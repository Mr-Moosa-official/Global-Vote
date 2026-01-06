import Image from "next/image";
import Link from "next/link";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { candidates } from "@/lib/data";

export default function CandidatesPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight font-headline">Meet the Candidates</h1>
        <p className="text-muted-foreground">Learn about the individuals running in this election.</p>
      </div>
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {candidates.map((candidate) => (
          <Card key={candidate.id} className="flex flex-col overflow-hidden transition-transform duration-300 hover:scale-105 hover:shadow-2xl hover:shadow-primary/20">
            <CardHeader className="p-0">
              <div className="relative h-56 w-full">
                <Image
                  src={candidate.avatar.imageUrl}
                  alt={`Portrait of ${candidate.name}`}
                  fill
                  className="object-cover"
                  data-ai-hint={candidate.avatar.imageHint}
                />
              </div>
            </CardHeader>
            <div className="flex flex-1 flex-col p-6">
                <CardTitle className="text-2xl font-headline">{candidate.name}</CardTitle>
                <Badge variant="secondary" className="mt-2 w-fit">{candidate.party}</Badge>
                <CardContent className="flex-1 p-0 mt-4">
                <p className="text-muted-foreground line-clamp-3">
                    {candidate.bio}
                </p>
                </CardContent>
                <CardFooter className="p-0 mt-6">
                <Button asChild className="w-full">
                    <Link href={`/candidates/${candidate.id}`}>View Profile & Vote</Link>
                </Button>
                </CardFooter>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
