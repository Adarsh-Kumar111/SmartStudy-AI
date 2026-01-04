'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import {
  BookOpen,
  GraduationCap,
  Calculator,
  Stethoscope,
  Notebook,
  FileText,
  Atom,
  Dna,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { cn } from '@/lib/utils';
import { AppHeader } from '@/components/app-header';

type Goal = 'class-10' | 'class-12' | 'jee' | 'neet';

const goals = [
  {
    id: 'class-10' as Goal,
    title: 'Class 10',
    icons: [
      <BookOpen key="book" className="h-8 w-8 text-indigo-400" />,
      <Notebook key="notebook" className="h-8 w-8 text-indigo-400" />,
    ],
  },
  {
    id: 'class-12' as Goal,
    title: 'Class 12',
    icons: [
      <GraduationCap key="cap" className="h-8 w-8 text-purple-400" />,
      <FileText key="syllabus" className="h-8 w-8 text-purple-400" />,
    ],
  },
  {
    id: 'jee' as Goal,
    title: 'JEE',
    icons: [
      <Calculator key="calc" className="h-8 w-8 text-blue-400" />,
      <Atom key="atom" className="h-8 w-8 text-blue-400" />,
    ],
  },
  {
    id: 'neet' as Goal,
    title: 'NEET',
    icons: [
      <Stethoscope key="stethoscope" className="h-8 w-8 text-pink-400" />,
      <Dna key="dna" className="h-8 w-8 text-pink-400" />,
    ],
  },
];

export default function OnboardingPage() {
  const [name, setName] = useState('');
  const [selectedGoal, setSelectedGoal] = useState<Goal | null>(null);
  const router = useRouter();

  const handleContinue = () => {
    if (name.trim() && selectedGoal) {
      try {
        localStorage.setItem('userName', name.trim());
        localStorage.setItem('fieldOfStudy', selectedGoal);
      } catch (error) {
        console.error("Could not save to local storage", error);
      }
      router.push('/study');
    }
  };

  return (
    <div className="flex flex-col min-h-dvh bg-gradient-to-br from-background to-blue-50 dark:from-background dark:to-indigo-900/20">
      <AppHeader />
      <main className="flex-1 flex items-center justify-center p-4">
        <div className="w-full max-w-4xl mx-auto text-center">
          <div className="mb-12 max-w-md mx-auto">
            <Label htmlFor="name" className="text-2xl font-bold tracking-tight text-foreground font-headline mb-4 block">
              First, what's your name?
            </Label>
            <Input
              id="name"
              type="text"
              placeholder="Enter your name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="p-6 text-lg text-center"
            />
          </div>
        
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-foreground font-headline">
            What are you preparing for?
          </h1>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
            Select your class or exam to get a personalized AI learning experience.
          </p>

          <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {goals.map((goal) => (
              <Card
                key={goal.id}
                onClick={() => setSelectedGoal(goal.id)}
                className={cn(
                  'cursor-pointer p-8 transition-all duration-300 transform hover:scale-105 hover:shadow-2xl',
                  'focus:outline-none focus:ring-4 focus:ring-primary/50',
                  selectedGoal === goal.id
                    ? 'bg-primary/10 border-primary shadow-xl scale-105'
                    : 'bg-card'
                )}
                tabIndex={0}
                onKeyDown={(e) => e.key === 'Enter' && setSelectedGoal(goal.id)}
              >
                <div className="flex justify-center items-center space-x-4 mb-4">
                  {goal.icons.map((icon, index) => (
                     <div key={index} className="bg-primary/10 p-4 rounded-full">
                        {icon}
                     </div>
                  ))}
                </div>
                <h3 className="text-xl font-semibold text-card-foreground">{goal.title}</h3>
              </Card>
            ))}
          </div>

          <div className="mt-12">
            <Button
              size="lg"
              onClick={handleContinue}
              disabled={!selectedGoal || !name.trim()}
              className="w-full max-w-xs mx-auto"
            >
              Continue
            </Button>
          </div>
        </div>
      </main>
    </div>
  );
}
