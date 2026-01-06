'use client';

import { useState, useEffect } from 'react';
import { notFound, useRouter } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { candidates } from '@/lib/data';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Loader2, CheckCircle2 } from 'lucide-react';
import { VoteIcon } from '@/components/icons';
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from '@/components/ui/alert-dialog';

export default function VotePage({ params }: { params: { id: string } }) {
  const router = useRouter();
  const [isVoting, setIsVoting] = useState(false);
  const [isConfirmed, setIsConfirmed] = useState(false);
  const [showConfetti, setShowConfetti] = useState(false);

  const candidate = candidates.find((c) => c.id === params.id);

  useEffect(() => {
    if (isConfirmed) {
      setShowConfetti(true);
      const timer = setTimeout(() => {
        router.push('/results');
      }, 5000);
      return () => clearTimeout(timer);
    }
  }, [isConfirmed, router]);
  
  if (!candidate) {
    notFound();
  }

  const handleVote = () => {
    setIsVoting(true);
    // Simulate API call for voting
    setTimeout(() => {
      setIsVoting(false);
      setIsConfirmed(true);
    }, 2000);
  };

  if (isConfirmed) {
    return (
        <div className="flex h-full min-h-[60vh] flex-col items-center justify-center text-center relative overflow-hidden">
            {showConfetti && Array.from({ length: 100 }).map((_, i) => (
                <div 
                    key={i} 
                    className="absolute rounded-full"
                    style={{
                        left: `${Math.random() * 100}%`,
                        animation: `confetti-fall ${Math.random() * 2 + 3}s linear ${Math.random() * 2}s infinite`,
                        width: `${Math.random() * 8 + 4}px`,
                        height: `${Math.random() * 8 + 4}px`,
                        background: `hsl(${Math.random() * 360}, 100%, 50%)`,
                        top: '-10px',
                    }}
                />
            ))}
            <style jsx>{`
                @keyframes confetti-fall {
                    from { transform: translateY(0) rotate(0deg); opacity: 1; }
                    to { transform: translateY(100vh) rotate(720deg); opacity: 0; }
                }
            `}</style>
            <CheckCircle2 className="mb-4 h-24 w-24 text-green-500 animate-pulse" />
            <h1 className="text-4xl font-bold font-headline">Vote Cast Successfully!</h1>
            <p className="mt-2 text-muted-foreground">Thank you for participating in the election.</p>
            <p className="mt-1 text-sm text-muted-foreground">A confirmation has been sent to your secure channels.</p>
            <Button asChild className="mt-8">
                <Link href="/results">View Live Results</Link>
            </Button>
      </div>
    );
  }

  return (
    <div className="flex items-center justify-center h-full min-h-[60vh]">
      <Card className="w-full max-w-lg">
        <CardHeader>
          <CardTitle className="text-2xl">Confirm Your Vote</CardTitle>
          <CardDescription>You are about to cast your vote. This action is final.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center gap-4 rounded-lg border p-4">
            <Image
              src={candidate.avatar.imageUrl}
              alt={candidate.avatar.description}
              width={80}
              height={80}
              className="rounded-full"
              data-ai-hint={candidate.avatar.imageHint}
            />
            <div>
              <p className="text-sm text-muted-foreground">You have selected:</p>
              <p className="text-xl font-bold font-headline">{candidate.name}</p>
              <p className="text-primary">{candidate.party}</p>
            </div>
          </div>
        </CardContent>
        <CardFooter className="flex flex-col gap-2">
            <AlertDialog>
              <AlertDialogTrigger asChild>
                <Button size="lg" className="w-full" disabled={isVoting}>
                    {isVoting ? <Loader2 className="mr-2 h-5 w-5 animate-spin" /> : <VoteIcon className="mr-2 h-5 w-5" />}
                    {isVoting ? 'Casting Vote...' : 'Confirm & Cast Your Vote'}
                </Button>
              </AlertDialogTrigger>
              <AlertDialogContent>
                <AlertDialogHeader>
                  <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
                  <AlertDialogDescription>
                    This action cannot be undone. Your vote for <span className="font-bold text-foreground">{candidate.name}</span> will be permanently recorded.
                  </AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter>
                  <AlertDialogCancel>Cancel</AlertDialogCancel>
                  <AlertDialogAction onClick={handleVote} className="bg-primary hover:bg-primary/80">Cast My Vote</AlertDialogAction>
                </AlertDialogFooter>
              </AlertDialogContent>
            </AlertDialog>
            <Button variant="link" asChild>
                <Link href="/candidates">Choose a different candidate</Link>
            </Button>
        </CardFooter>
      </Card>
    </div>
  );
}
