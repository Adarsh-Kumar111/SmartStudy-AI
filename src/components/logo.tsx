import Image from 'next/image';
import Link from 'next/link';
import { BrainCircuit } from 'lucide-react';

export function Logo() {
  return (
    <Link href="/" className="flex items-center space-x-2">
      <div className="bg-primary rounded-full p-1.5">
        <BrainCircuit className="h-6 w-6 text-primary-foreground" />
      </div>
      <span className="font-bold hidden sm:inline-block">SmartStudy AI</span>
    </Link>
  );
}
