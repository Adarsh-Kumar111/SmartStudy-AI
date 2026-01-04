import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import {
  Languages,
  Sparkles,
  FileText,
  AudioLines,
  Download,
  User,
  ArrowRight,
  Users,
  ClipboardList,
  Gem,
  CircleDollarSign,
  Star,
  BrainCircuit,
} from 'lucide-react';
import { LandingHeader } from '@/components/landing-header';
import { QuizSection } from '@/components/quiz-section';

const features = [
  {
    icon: <Languages className="h-8 w-8 text-primary" />,
    title: 'Multilingual Support',
    description:
      'Learn in your preferred language with comprehensive multilingual support.',
  },
  {
    icon: <Sparkles className="h-8 w-8 text-primary" />,
    title: 'AI Study Assistant',
    description:
      'Get personalized study recommendations and assistance from our smart AI.',
  },
  {
    icon: <FileText className="h-8 w-8 text-primary" />,
    title: 'Notes Generator',
    description:
      'Automatically summarize your study materials into concise, easy-to-review notes.',
  },
  {
    icon: <AudioLines className="h-8 w-8 text-primary" />,
    title: 'Text-to-Speech',
    description:
      'Listen to your notes and summaries on the go with our text-to-speech feature.',
  },
  {
    icon: <Download className="h-8 w-8 text-primary" />,
    title: 'Downloadable Content',
    description:
      'Save your generated notes and summaries as PDF or audio files for offline access.',
  },
  {
    icon: <User className="h-8 w-8 text-primary" />,
    title: 'User Profiles',
    description:
      'Create a profile to save your progress, preferences, and study history.',
  },
  {
    icon: <Users className="h-8 w-8 text-primary" />,
    title: 'Group Discussion',
    description:
      'Collaborate with peers, ask questions, and share insights in dedicated study groups.',
  },
  {
    icon: <ClipboardList className="h-8 w-8 text-primary" />,
    title: 'PYQ Practice',
    description:
      'Practice with previous year questions to ace your exams with confidence.',
  },
];

const rewards = [
  {
    icon: <Star className="h-8 w-8 text-orange-500" />,
    title: 'Points (Level 1)',
    description:
      'Start your journey by answering easy questions to earn points and build your foundation.',
  },
  {
    icon: <CircleDollarSign className="h-8 w-8 text-yellow-500" />,
    title: 'Gold Coins (Level 2)',
    description:
      'Tackle moderate questions to collect gold coins. Level up after 100 correct answers!',
  },
  {
    icon: <Gem className="h-8 w-8 text-blue-500" />,
    title: 'Diamonds (Level 3)',
    description:
      'Challenge yourself with hard questions to earn diamonds and unlock exclusive features.',
  },
];

export default function LandingPage() {
  return (
    <div className="flex flex-col min-h-dvh bg-background">
      <LandingHeader />
      <main className="flex-1">
        <section className="w-full py-20 md:py-32 lg:py-40 bg-card/50">
          <div className="container px-4 md:px-6 mx-auto">
            <div className="grid gap-6 lg:grid-cols-2 lg:gap-16">
              <div className="flex flex-col justify-center space-y-4">
                <div className="space-y-2">
                  <h1 className="text-4xl font-bold tracking-tighter sm:text-5xl xl:text-6xl/none font-headline">
                    Welcome to Smart Study
                  </h1>
                  <p className="max-w-[600px] text-muted-foreground md:text-xl">
                    An intelligent learning tool to help you study smarter, not
                    harder. Leverage AI to summarize notes, generate content,
                    and more.
                  </p>
                </div>
                <div className="flex flex-col gap-2 min-[400px]:flex-row">
                  <Button asChild size="lg">
                    <Link href="/onboarding">
                      Get Started <ArrowRight className="ml-2 h-5 w-5" />
                    </Link>
                  </Button>
                </div>
              </div>
              <div className="flex items-center justify-center">
                <Sparkles
                  className="h-48 w-48 text-primary/10 animate-pulse"
                  strokeWidth={1}
                />
              </div>
            </div>
          </div>
        </section>

        <section id="features" className="w-full py-12 md:py-24 lg:py-32">
          <div className="container px-4 md:px-6 mx-auto">
            <div className="flex flex-col items-center justify-center space-y-4 text-center">
              <div className="space-y-2">
                <div className="inline-block rounded-lg bg-secondary px-3 py-1 text-sm font-medium">
                  Key Features
                </div>
                <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl font-headline">
                  A Smarter Way to Learn
                </h2>
                <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                  Our platform is packed with features designed to enhance your
                  learning experience and boost your productivity.
                </p>
              </div>
            </div>
            <div className="mx-auto grid max-w-6xl items-start gap-8 sm:grid-cols-2 md:gap-12 lg:grid-cols-4 mt-12">
              {features.map((feature, index) => (
                <Card
                  key={index}
                  className="hover:shadow-lg transition-shadow duration-300"
                >
                  <CardHeader className="flex flex-row items-center gap-4">
                    {feature.icon}
                    <CardTitle>{feature.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground">
                      {feature.description}
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        <section id="rewards" className="w-full py-12 md:py-24 lg:py-32 bg-card/50">
          <div className="container px-4 md:px-6 mx-auto">
            <div className="flex flex-col items-center justify-center space-y-4 text-center">
              <div className="space-y-2">
                <div className="inline-block rounded-lg bg-secondary px-3 py-1 text-sm font-medium">
                  Play &amp; Earn
                </div>
                <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl font-headline">
                  Get Rewarded for Learning
                </h2>
                <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                  Stay motivated and earn rewards for your dedication and hard work. The more you learn, the more you earn!
                </p>
              </div>
            </div>
            <div className="mx-auto grid max-w-4xl items-start gap-8 sm:grid-cols-2 md:gap-12 lg:grid-cols-3 mt-12">
              {rewards.map((reward, index) => (
                <Card
                  key={index}
                  className="hover:shadow-lg transition-shadow duration-300 flex flex-col items-center text-center"
                >
                  <CardHeader className="flex flex-col items-center gap-4">
                    {reward.icon}
                    <CardTitle>{reward.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground">
                      {reward.description}
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>
            <div className="mx-auto max-w-4xl mt-12">
               <Card className="hover:shadow-lg transition-shadow duration-300">
                <CardHeader className="flex flex-row items-center gap-4">
                    <BrainCircuit className="h-8 w-8 text-primary" />
                    <CardTitle>Today's Question</CardTitle>
                </CardHeader>
                <CardContent>
                    <CardDescription className="mb-4">
                        A new question every day to challenge you and help you earn points.
                    </CardDescription>
                    <p className="text-lg font-semibold mb-4">What is the powerhouse of the cell?</p>
                </CardContent>
              </Card>
            </div>
            <div className="mx-auto max-w-4xl mt-12">
              <QuizSection />
            </div>
          </div>
        </section>
      </main>

      <footer className="flex flex-col gap-2 sm:flex-row py-6 w-full shrink-0 items-center px-4 md:px-6 border-t">
        <p className="text-xs text-muted-foreground">
          &copy; {new Date().getFullYear()} Smart Study. All rights reserved.
        </p>
        <nav className="sm:ml-auto flex gap-4 sm:gap-6">
          <Link
            href="#"
            className="text-xs hover:underline underline-offset-4"
            prefetch={false}
          >
            Terms of Service
          </Link>
          <Link
            href="#"
            className="text-xs hover:underline underline-offset-4"
            prefetch={false}
          >
            Privacy
          </Link>
        </nav>
      </footer>
    </div>
  );
}
