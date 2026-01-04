'use client';

import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardFooter, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { Progress } from "@/components/ui/progress";
import { generateQuiz } from "@/ai/flows/generate-quiz";
import type { QuizQuestion } from "@/ai/schemas";
import { useToast } from "@/hooks/use-toast";
import { Star, CircleDollarSign, Gem } from "lucide-react";
import type { FieldOfStudy } from "./personalization-modal";

type QuizState = 'topic' | 'loading' | 'active' | 'results';

const getFieldOfStudyName = (field: FieldOfStudy | null) => {
    switch (field) {
        case 'class-10': return 'Class 10';
        case 'class-12': return 'Class 12';
        case 'jee': return 'JEE';
        case 'neet': return 'NEET';
        case 'exploring': return 'General Knowledge';
        default: return '';
    }
}

export function QuizSection() {
    const [quizState, setQuizState] = useState<QuizState>('topic');
    const [topic, setTopic] = useState('');
    const [questions, setQuestions] = useState<QuizQuestion[]>([]);
    const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
    const [userAnswers, setUserAnswers] = useState<string[]>([]);
    const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
    const [fieldOfStudy, setFieldOfStudy] = useState<FieldOfStudy | null>(null);
    const { toast } = useToast();
    
    useEffect(() => {
        try {
            const storedField = localStorage.getItem('fieldOfStudy') as FieldOfStudy | null;
            if (storedField) {
                setFieldOfStudy(storedField);
            }
        } catch (error) {
            console.error("Could not access local storage", error);
        }
    }, []);

    const handleTopicSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        let finalTopic = topic.trim();
        if (!finalTopic) {
            const fieldName = getFieldOfStudyName(fieldOfStudy);
            if (fieldName) {
                finalTopic = fieldName;
            } else {
                toast({ title: "Please enter a topic", variant: "destructive" });
                return;
            }
        }
        
        setQuizState('loading');
        try {
            const quizData = await generateQuiz({ topic: finalTopic });
            if (quizData.questions && quizData.questions.length > 0) {
              setQuestions(quizData.questions);
              setQuizState('active');
            } else {
              throw new Error("No questions generated.");
            }
        } catch (error) {
            console.error(error);
            toast({ title: "Failed to generate quiz", description: "Please try a different topic.", variant: "destructive" });
            setQuizState('topic');
        }
    };

    const handleNextQuestion = () => {
        if (selectedAnswer === null) {
            toast({ title: "Please select an answer", variant: "destructive" });
            return;
        }
        
        setUserAnswers(prev => [...prev, selectedAnswer]);
        setSelectedAnswer(null);

        if (currentQuestionIndex < questions.length - 1) {
            setCurrentQuestionIndex(i => i + 1);
        } else {
             // to show the final result, we add the last answer and then set the state
            setUserAnswers(prev => [...prev, selectedAnswer]);
            setQuizState('results');
        }
    };
    
    const calculateScore = () => {
        return userAnswers.reduce((score, answer, index) => {
            if (questions[index] && answer === questions[index].correctAnswer) {
                return score + 1;
            }
            return score;
        }, 0);
    };

    const resetQuiz = () => {
        setQuizState('topic');
        setTopic('');
        setQuestions([]);
        setCurrentQuestionIndex(0);
        setUserAnswers([]);
        setSelectedAnswer(null);
    }
    
    const score = quizState === 'results' ? calculateScore() : 0;

    const progress = questions.length > 0 ? ((currentQuestionIndex + 1) / questions.length) * 100 : 0;
    const currentQuestion = questions[currentQuestionIndex];
    
    const getPointsIcon = () => {
      if (questions.length === 0) return <Star className="h-10 w-10 text-orange-500" />;
      const percentage = (score / questions.length) * 100;
      if (percentage > 80) return <Gem className="h-10 w-10 text-blue-500 animate-pulse" />;
      if (percentage > 50) return <CircleDollarSign className="h-10 w-10 text-yellow-500 animate-pulse" />;
      return <Star className="h-10 w-10 text-orange-500 animate-pulse" />;
    };

    return (
        <Card className="w-full">
            <CardHeader>
                <CardTitle>Quiz Time!</CardTitle>
                <CardDescription>Test your knowledge and earn points.</CardDescription>
            </CardHeader>
            <CardContent>
                {quizState === 'topic' && (
                    <form onSubmit={handleTopicSubmit} className="space-y-4">
                        <Label htmlFor="topic">What would you like to be quizzed on?</Label>
                        <input
                            id="topic"
                            value={topic}
                            onChange={(e) => setTopic(e.target.value)}
                            placeholder={fieldOfStudy ? `e.g., '${getFieldOfStudyName(fieldOfStudy)} topics'` : "e.g., 'Photosynthesis'"}
                            className="w-full p-2 border rounded-md"
                        />
                        <Button type="submit" className="w-full">Start Quiz</Button>
                    </form>
                )}
                {quizState === 'loading' && (
                   <div className="flex flex-col items-center justify-center space-y-2">
                        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
                        <p>Generating your quiz...</p>
                    </div>
                )}
                {quizState === 'active' && currentQuestion && (
                    <div className="space-y-4">
                        <Progress value={progress} className="w-full mb-4" />
                        <p className="text-sm text-muted-foreground">Question {currentQuestionIndex + 1} of {questions.length}</p>
                        <p className="text-lg font-semibold whitespace-pre-wrap">{currentQuestion.questionText}</p>
                        <RadioGroup onValueChange={setSelectedAnswer} value={selectedAnswer || ""}>
                            {currentQuestion.options.map((option, index) => (
                                <div key={index} className="flex items-center space-x-2">
                                    <RadioGroupItem value={option} id={`option-${index}`} />
                                    <Label htmlFor={`option-${index}`}>{option}</Label>
                                </div>
                            ))}
                        </RadioGroup>
                    </div>
                )}
                {quizState === 'results' && (
                    <div className="text-center space-y-4">
                        <h2 className="text-2xl font-bold">🎉 Congratulations! 🎉</h2>
                        <p className="text-lg">You scored {score} out of {questions.length}.</p>
                        <div className="flex justify-center items-center gap-2">
                            <p>You earned {score * 10} points!</p> 
                            {getPointsIcon()}
                        </div>
                        <Button onClick={resetQuiz}>Play Again</Button>
                    </div>
                )}
            </CardContent>
            {quizState === 'active' && (
                <CardFooter>
                    <Button onClick={handleNextQuestion} className="w-full">
                        {currentQuestionIndex < questions.length - 1 ? 'Next Question' : 'Finish Quiz'}
                    </Button>
                </CardFooter>
            )}
        </Card>
    );
}
