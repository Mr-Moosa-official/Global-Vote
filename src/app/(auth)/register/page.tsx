'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Progress } from '@/components/ui/progress';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { CheckCircle2 } from 'lucide-react';

const steps = [
  { id: 1, name: 'Account Details' },
  { id: 2, name: 'Personal Information' },
  { id: 3, name: 'Identity Verification' },
];

export default function RegisterPage() {
  const [step, setStep] = useState(1);
  const [isComplete, setIsComplete] = useState(false);

  const progress = (step / steps.length) * 100;

  const handleNext = (e: React.FormEvent) => {
    e.preventDefault();
    if (step < steps.length) {
      setStep(step + 1);
    } else {
      setIsComplete(true);
    }
  };

  if (isComplete) {
    return (
        <Card>
            <CardHeader>
                <CardTitle className="flex items-center gap-2 text-2xl">
                    <CheckCircle2 className="h-8 w-8 text-green-500" />
                    Registration Complete
                </CardTitle>
                <CardDescription>Your account has been created successfully.</CardDescription>
            </CardHeader>
            <CardContent>
                <Alert>
                    <AlertTitle>Verification Pending</AlertTitle>
                    <AlertDescription>
                        You will receive a confirmation once your identity has been verified. You can now log in to explore the platform.
                    </AlertDescription>
                </Alert>
            </CardContent>
            <CardFooter>
                <Button className="w-full bg-primary hover:bg-primary/90" asChild>
                    <Link href="/login">Proceed to Login</Link>
                </Button>
            </CardFooter>
        </Card>
    )
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-2xl">Create Your Account</CardTitle>
        <CardDescription>
            Step {step}: {steps[step - 1].name}
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleNext} className="space-y-4">
          <Progress value={progress} className="mb-6" />

          {step === 1 && (
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input id="email" type="email" placeholder="you@example.com" required />
              </div>
              <div className="space-y-2">
                <Label htmlFor="password">Password</Label>
                <Input id="password" type="password" required />
              </div>
              <div className="space-y-2">
                <Label htmlFor="confirm-password">Confirm Password</Label>
                <Input id="confirm-password" type="password" required />
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-4">
                <div className="space-y-2">
                    <Label htmlFor="full-name">Full Name</Label>
                    <Input id="full-name" placeholder="John Doe" required />
                </div>
                <div className="space-y-2">
                    <Label htmlFor="dob">Date of Birth</Label>
                    <Input id="dob" type="date" required />
                </div>
                <div className="space-y-2">
                    <Label htmlFor="country">Country of Citizenship</Label>
                    <Input id="country" placeholder="Your Country" required />
                </div>
            </div>
          )}

          {step === 3 && (
            <div className="space-y-4 text-center">
                <Label className="text-base">Simulated Identity Verification</Label>
                <p className="text-sm text-muted-foreground">In a real application, you would be prompted to upload identity documents or use a third-party verification service.</p>
                <div className="rounded-lg border-2 border-dashed border-border p-8">
                    <p className="font-semibold">Verification Step Placeholder</p>
                    <p className="text-xs text-muted-foreground mt-2">Click "Complete Registration" to simulate successful verification.</p>
                </div>
            </div>
          )}

          <div className="flex justify-end pt-4">
            <Button type="submit" className="bg-primary hover:bg-primary/90">
              {step === steps.length ? 'Complete Registration' : 'Next Step'}
            </Button>
          </div>
        </form>
      </CardContent>
      <CardFooter className="flex justify-center">
        <p className="text-sm text-muted-foreground">
          Already have an account?{' '}
          <Link href="/login" className="font-medium text-primary hover:underline">
            Login
          </Link>
        </p>
      </CardFooter>
    </Card>
  );
}
