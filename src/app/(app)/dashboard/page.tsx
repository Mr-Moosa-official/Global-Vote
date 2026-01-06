import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowRight, Users, BarChart, ShieldCheck } from "lucide-react";

export default function DashboardPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight font-headline">Welcome, Voter!</h1>
        <p className="text-muted-foreground">Here's an overview of the current international election.</p>
      </div>
      
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <Card className="flex flex-col">
          <CardHeader>
            <CardTitle className="flex items-center gap-3">
              <Users className="h-6 w-6 text-primary" />
              <span>Browse Candidates</span>
            </CardTitle>
            <CardDescription>
              Get to know the candidates. Read their bios, platforms, and visions for the future.
            </CardDescription>
          </CardHeader>
          <CardContent className="flex-grow">
            <p>In-depth profiles are available to help you make an informed decision.</p>
          </CardContent>
          <CardContent>
            <Button asChild className="w-full">
              <Link href="/candidates">
                View Candidates <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </CardContent>
        </Card>

        <Card className="flex flex-col">
          <CardHeader>
            <CardTitle className="flex items-center gap-3">
              <BarChart className="h-6 w-6 text-accent" />
              <span>Live Results</span>
            </CardTitle>
            <CardDescription>
              Watch the election results unfold in real-time with our anonymous data visualizations.
            </CardDescription>
          </CardHeader>
          <CardContent className="flex-grow">
            <p>Results are aggregated securely and anonymously to ensure voter privacy.</p>
          </CardContent>
          <CardContent>
            <Button asChild variant="secondary" className="w-full">
              <Link href="/results">
                See Results <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </CardContent>
        </Card>

        <Card className="flex flex-col md:col-span-2 lg:col-span-1">
          <CardHeader>
            <CardTitle className="flex items-center gap-3">
              <ShieldCheck className="h-6 w-6 text-green-500" />
              <span>Your Vote is Secure</span>
            </CardTitle>
            <CardDescription>
              Our platform uses state-of-the-art security to protect the integrity of your vote.
            </CardDescription>
          </CardHeader>
          <CardContent className="flex-grow">
            <ul className="list-disc space-y-2 pl-5 text-sm text-muted-foreground">
              <li>End-to-end encryption</li>
              <li>Robust identity verification</li>
              <li>Transparent and auditable system</li>
            </ul>
          </CardContent>
          <CardContent>
            <Button asChild variant="outline" className="w-full">
                <Link href="/security">
                    Learn More About Security
                </Link>
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
