import Link from 'next/link';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Logo } from '@/components/logo';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export default function LandingPage() {
  const heroImage = PlaceHolderImages.find((img) => img.id === 'landing-hero');

  return (
    <div className="relative flex min-h-screen flex-col">
      {heroImage && (
        <Image
          src={heroImage.imageUrl}
          alt={heroImage.description}
          fill
          className="object-cover"
          data-ai-hint={heroImage.imageHint}
          priority
        />
      )}
      <div className="absolute inset-0 bg-background/80 backdrop-blur-sm" />
      <div className="relative z-10 flex flex-1 flex-col items-center justify-center text-center">
        <div className="mb-8 animate-fade-in-down">
          <Logo />
        </div>
        <h1 className="font-headline text-5xl font-bold tracking-tighter text-primary-foreground md:text-7xl">
          The Future of Global Democracy
        </h1>
        <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground md:text-xl">
          Securely cast your vote from anywhere in the world. Join the new era of transparent and accessible elections.
        </p>
        <div className="mt-8 flex gap-4">
          <Button asChild size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground">
            <Link href="/register">Get Started</Link>
          </Button>
          <Button asChild size="lg" variant="outline">
            <Link href="/login">Login</Link>
          </Button>
        </div>
      </div>
      <footer className="relative z-10 py-4 text-center text-sm text-muted-foreground">
        © {new Date().getFullYear()} Global Vote. All rights reserved.
      </footer>
    </div>
  );
}
