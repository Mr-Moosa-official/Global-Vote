import { candidates } from '@/lib/data';
import { notFound } from 'next/navigation';
import Image from 'next/image';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Check, ArrowRight } from 'lucide-react';
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from '@/components/ui/carousel';
import Link from 'next/link';
import { VoteIcon } from '@/components/icons';

export default function CandidateDetailPage({ params }: { params: { id: string } }) {
  const candidate = candidates.find((c) => c.id === params.id);

  if (!candidate) {
    notFound();
  }

  return (
    <div className="mx-auto max-w-5xl space-y-8">
      <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
        <div className="md:col-span-1">
          <Card className="overflow-hidden sticky top-6">
            <div className="relative h-80 w-full">
                <Image
                    src={candidate.avatar.imageUrl}
                    alt={`Portrait of ${candidate.name}`}
                    fill
                    className="object-cover"
                    data-ai-hint={candidate.avatar.imageHint}
                />
            </div>
            <CardHeader>
              <CardTitle className="text-3xl font-headline">{candidate.name}</CardTitle>
              <Badge variant="secondary" className="w-fit text-base">{candidate.party}</Badge>
            </CardHeader>
            <CardContent>
              <Button asChild size="lg" className="w-full">
                <Link href={`/vote/${candidate.id}`}>
                    <VoteIcon className="mr-2 h-5 w-5"/>
                    Vote for {candidate.name.split(' ')[0]}
                </Link>
              </Button>
            </CardContent>
          </Card>
        </div>

        <div className="md:col-span-2 space-y-8">
          <Card>
            <CardHeader>
              <CardTitle>About {candidate.name}</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">{candidate.bio}</p>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader>
              <CardTitle>Platform</CardTitle>
              <CardDescription>Key policies and initiatives.</CardDescription>
            </CardHeader>
            <CardContent>
              <ul className="space-y-4">
                {candidate.platform.map((item, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <Check className="h-5 w-5 text-primary flex-shrink-0 mt-1" />
                    <div>
                      <h4 className="font-semibold">{item.title}</h4>
                      <p className="text-muted-foreground text-sm">{item.description}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Media Gallery</CardTitle>
            </CardHeader>
            <CardContent>
                <Carousel className="w-full">
                    <CarouselContent>
                        {candidate.gallery.map((image, index) => (
                        <CarouselItem key={index}>
                            <div className="relative aspect-video w-full overflow-hidden rounded-lg">
                            <Image
                                src={image.imageUrl}
                                alt={image.description}
                                fill
                                className="object-cover"
                                data-ai-hint={image.imageHint}
                            />
                            </div>
                        </CarouselItem>
                        ))}
                    </CarouselContent>
                    <CarouselPrevious className="ml-14" />
                    <CarouselNext className="mr-14" />
                </Carousel>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
