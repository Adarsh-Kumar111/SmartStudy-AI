'use client';

import { useEffect, useState, useRef } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardActions } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { useToast } from '@/hooks/use-toast';
import {
  FileText,
  ImageIcon,
  Link as LinkIcon,
  Mic,
  Plus,
  Send,
  Upload,
  Youtube,
  Volume2,
  Loader,
} from 'lucide-react';
import { summarizeNotes } from '@/ai/flows/summarize-notes';
import { solveScienceProblem } from '@/ai/flows/solve-science-problem';
import { textToSpeech } from '@/ai/flows/text-to-speech';
import { voiceOptions, type VoiceId } from '@/ai/schemas';
import { Textarea } from './ui/textarea';
import type { ChatItem } from './chat-sidebar';
import { RadioGroup, RadioGroupItem } from './ui/radio-group';
import { Label } from './ui/label';

type ResultCardProps = {
  title: string;
  children: React.ReactNode;
  actions?: React.ReactNode;
};

function ResultCard({ title, children, actions }: ResultCardProps) {
  return (
    <Card className="mt-8 w-full">
      <CardHeader>
        <CardTitle>{title}</CardTitle>
      </CardHeader>
      <CardContent>{children}</CardContent>
      {actions && <CardActions>{actions}</CardActions>}
    </Card>
  );
}

const isScienceProblem = (text: string): boolean => {
    const lowerCaseText = text.toLowerCase();
    const mathRegex = /[\d+\-*/^=()√]/;
    const hasMathChars = mathRegex.test(lowerCaseText);
    
    const scienceKeywords = [
        'solve', 'calculate', 'what is', 'find the', 'determine',
        'equation', 'variable', 'integral', 'derivative', 'algebra', 'geometry',
        'force', 'mass', 'acceleration', 'velocity', 'energy', 'work', 'power', 'momentum', 'gravity', 'electric field', 'magnetic field',
        'reaction', 'molecule', 'atom', 'element', 'compound', 'molarity', 'stoichiometry', 'equilibrium'
    ];

    const hasScienceKeywords = scienceKeywords.some(kw => lowerCaseText.includes(kw));

    return hasMathChars || hasScienceKeywords;
}

export function StudyTool({ onNewSummary, activeChat }: { onNewSummary: (item: ChatItem) => void, activeChat: ChatItem | null | undefined }) {
  const [prompt, setPrompt] = useState('');
  const [loading, setLoading] = useState(false);
  const [summary, setSummary] = useState('');
  const [activeInput, setActiveInput] = useState<string | null>(null);
  const [textInput, setTextInput] = useState('');
  const [isRecording, setIsRecording] = useState(false);
  const [currentResultTitle, setCurrentResultTitle] = useState('Result');

  const [showTts, setShowTts] = useState(false);
  const [ttsLoading, setTtsLoading] = useState(false);
  const [selectedVoice, setSelectedVoice] = useState<VoiceId>(voiceOptions[0].id);
  const [audioDataUri, setAudioDataUri] = useState<string | null>(null);

  const { toast } = useToast();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const recognitionRef = useRef<any>(null);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
      if (SpeechRecognition) {
        const recognition = new SpeechRecognition();
        recognition.continuous = true;
        recognition.interimResults = true;
        recognition.onresult = (event: any) => {
          let interimTranscript = '';
          let finalTranscript = '';
          for (let i = event.resultIndex; i < event.results.length; ++i) {
            if (event.results[i].isFinal) {
              finalTranscript += event.results[i][0].transcript;
            } else {
              interimTranscript += event.results[i][0].transcript;
            }
          }
          setPrompt(finalTranscript + interimTranscript);
        };
        recognitionRef.current = recognition;
      } else {
        console.warn("Speech recognition not supported in this browser.");
      }
    }
  }, []);

  const handleMicClick = () => {
    if (isRecording) {
      recognitionRef.current?.stop();
      setIsRecording(false);
    } else {
      if (recognitionRef.current) {
        setPrompt('');
        recognitionRef.current.start();
        setIsRecording(true);
      } else {
        toast({
          title: "Feature not supported",
          description: "Speech recognition is not available in your browser.",
          variant: "destructive"
        });
      }
    }
  };

  const resetTtsState = () => {
    setShowTts(false);
    setTtsLoading(false);
    setAudioDataUri(null);
  };

  useEffect(() => {
    if (activeChat) {
      setPrompt('');
      setSummary(activeChat.summary);
      setCurrentResultTitle(activeChat.title);
      setActiveInput(null);
      resetTtsState();
    } else {
      setSummary('');
      setCurrentResultTitle('Result');
      setActiveInput(null);
      resetTtsState();
    }
  }, [activeChat]);

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
        if(file.type.startsWith('text/')) {
            const reader = new FileReader();
            reader.onload = (e) => {
                const text = e.target?.result as string;
                setTextInput(text);
                setActiveInput('text');
            };
            reader.readAsText(file);
        } else {
            toast({
                title: 'Unsupported file type',
                description: `Files of type ${file.type} are not supported yet. Please upload a text file.`,
                variant: 'destructive',
            });
        }
    }
  };

  const handleFileClick = (fileType: string) => {
    if (fileType === 'text') {
      setActiveInput('text');
    } else if (fileType === 'file') {
        fileInputRef.current?.click();
    } else {
      toast({
        title: 'Feature coming soon!',
        description: `Uploading ${fileType} files is not yet implemented.`,
      });
    }
  };

  const processAndSubmit = async (textToProcess: string, title: string) => {
    if (!textToProcess.trim()) {
        toast({
            title: 'Input needed',
            description: 'Please enter some text or a problem.',
            variant: 'destructive',
        });
        return false;
    }

    setLoading(true);
    setSummary('');
    setCurrentResultTitle(title);
    resetTtsState();
    try {
      let resultSummary = '';
      if (isScienceProblem(textToProcess)) {
        const result = await solveScienceProblem({ problem: textToProcess });
        resultSummary = result.solution;
      } else {
        const result = await summarizeNotes({ notes: textToProcess });
        resultSummary = result.summary;
      }
      setSummary(resultSummary);
      if (!activeChat || activeChat.summary !== resultSummary) {
        onNewSummary({
          id: new Date().toISOString(),
          title: title.substring(0, 40) + (title.length > 40 ? '...' : ''),
          summary: resultSummary,
          date: new Date(),
        });
      }
      return true;
    } catch (error) {
      console.error(error);
      toast({
        title: 'Error processing your request',
        description: 'An unexpected error occurred. Please try again.',
        variant: 'destructive',
      });
      return false;
    } finally {
      setLoading(false);
    }
  };
  
  const handleSearchSubmit = async () => {
    const success = await processAndSubmit(prompt, prompt);
    if(success) {
      setPrompt('');
    }
  };
  
  const handleTextSubmit = async () => {
    const success = await processAndSubmit(textInput, textInput);
    if (success) {
        setActiveInput(null);
        setTextInput('');
    }
  };

  const handleGenerateAudio = async () => {
    if (!summary) return;
    setTtsLoading(true);
    setAudioDataUri(null);
    try {
      const result = await textToSpeech({ text: summary, voice: selectedVoice });
      setAudioDataUri(result.audioDataUri);
    } catch (error) {
      console.error("Error generating audio", error);
      toast({
        title: "Failed to generate audio",
        description: "Please try again later.",
        variant: "destructive",
      });
    } finally {
      setTtsLoading(false);
    }
  }

  const renderResultActions = () => {
    if (loading || !summary) return null;

    return (
      <>
        <Button variant="ghost" onClick={() => setShowTts(s => !s)}>
          <Volume2 className="mr-2" />
          Listen
        </Button>
        {/* Other actions can go here */}
      </>
    );
  }

  return (
    <div className="flex flex-col justify-between h-full w-full max-w-4xl mx-auto pt-8">
      <div className="flex-1 overflow-y-auto">
        {(loading || summary) && (
          <ResultCard title={currentResultTitle} actions={renderResultActions()}>
            {loading ? (
              <div className="flex items-center space-x-2">
                <Loader className="animate-spin" />
                <p>Loading...</p>
              </div>
            ) : (
              <div className="space-y-4">
                <p className="whitespace-pre-wrap">{summary}</p>
                {showTts && (
                  <Card className="bg-muted/50">
                    <CardContent className="p-4 space-y-4">
                       <p className="font-medium">Select a voice</p>
                       <RadioGroup onValueChange={(v) => setSelectedVoice(v as VoiceId)} value={selectedVoice}>
                          <div className="grid grid-cols-2 gap-4">
                            {voiceOptions.map(voice => (
                                <div key={voice.id} className="flex items-center space-x-2">
                                  <RadioGroupItem value={voice.id} id={`v-${voice.id}`} />
                                  <Label htmlFor={`v-${voice.id}`}>{voice.name}</Label>
                                </div>
                            ))}
                          </div>
                        </RadioGroup>

                        <Button onClick={handleGenerateAudio} disabled={ttsLoading}>
                          {ttsLoading && <Loader className="mr-2 animate-spin" />}
                          Generate Audio
                        </Button>
                        
                        {audioDataUri && (
                           <audio controls src={audioDataUri} className="w-full">
                            Your browser does not support the audio element.
                           </audio>
                        )}
                    </CardContent>
                  </Card>
                )}
              </div>
            )}
          </ResultCard>
        )}
        {activeInput === 'text' && !summary && (
           <ResultCard title="Paste your text, or a math, physics, or chemistry problem">
            <div className="space-y-4">
              <Textarea
                placeholder="Enter the text you want to summarize or the problem you want to solve..."
                className="min-h-[200px] text-base"
                value={textInput}
                onChange={(e) => setTextInput(e.target.value)}
                disabled={loading}
              />
              <div className="flex justify-end gap-2">
                <Button variant="ghost" onClick={() => { setActiveInput(null); setTextInput('') }} disabled={loading}>Cancel</Button>
                <Button onClick={handleTextSubmit} disabled={loading}>
                  {loading ? 'Processing...' : 'Submit'}
                </Button>
              </div>
            </div>
          </ResultCard>
        )}
      </div>

      <div className="mt-8 pb-4">
          <div className="relative w-full">
            <Textarea
              placeholder="Ask me anything, or solve a math, physics, or chemistry problem..."
              className="pl-4 pr-24 py-3 text-base rounded-2xl resize-none min-h-[52px]"
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              onKeyDown={(e) => {
                  if (e.key === 'Enter' && !e.shiftKey) {
                      e.preventDefault();
                      handleSearchSubmit();
                  }
              }}
              disabled={loading}
            />
            <div className="absolute right-3 top-1/2 -translate-y-1/2 flex items-center space-x-1">
              <Button variant="ghost" size="icon" className="rounded-full" disabled={loading} onClick={handleMicClick}>
                <Mic className={`h-5 w-5 ${isRecording ? 'text-red-500' : ''}`} />
              </Button>
              <Button size="icon" className="rounded-full" onClick={handleSearchSubmit} disabled={loading || !prompt.trim()}>
                <Send className="h-5 w-5" />
              </Button>
            </div>
          </div>

          <Card className="bg-card/50 mt-4">
            <CardContent className="p-4">
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-2 text-center">
                <button
                  className="flex flex-col items-center justify-center space-y-1 p-3 rounded-lg hover:bg-accent transition-colors"
                  onClick={() => handleFileClick('text')}
                >
                  <FileText className="h-7 w-7 text-primary" />
                  <span className="text-xs font-medium">Text</span>
                </button>
                <button
                  className="flex flex-col items-center justify-center space-y-1 p-3 rounded-lg hover:bg-accent transition-colors"
                  onClick={() => handleFileClick('image')}
                >
                  <ImageIcon className="h-7 w-7 text-primary" />
                  <span className="text-xs font-medium">Image</span>
                </button>
                <button
                  className="flex flex-col items-center justify-center space-y-1 p-3 rounded-lg hover:bg-accent transition-colors"
                  onClick={() => handleFileClick('link')}
                >
                  <LinkIcon className="h-7 w-7 text-primary" />
                  <span className="text-xs font-medium">Link</span>
                </button>
                <button
                  className="flex flex-col items-center justify-center space-y-1 p-3 rounded-lg hover:bg-accent transition-colors"
                  onClick={() => handleFileClick('YouTube')}
                >
                  <Youtube className="h-7 w-7 text-primary" />
                  <span className="text-xs font-medium">YouTube</span>
                </button>
                <button
                  className="flex flex-col items-center justify-center space-y-1 p-3 rounded-lg hover:bg-accent transition-colors"
                  onClick={() => handleFileClick('file')}
                >
                  <Upload className="h-7 w-7 text-primary" />
                  <span className="text-xs font-medium">Upload</span>
                </button>
              </div>
            </CardContent>
          </Card>
          <input type="file" ref={fileInputRef} onChange={handleFileUpload} className="hidden" accept="text/*" />
      </div>
    </div>
  );
}
