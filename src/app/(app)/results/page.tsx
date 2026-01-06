'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { ChartContainer, ChartTooltip, ChartTooltipContent, ChartConfig } from '@/components/ui/chart';
import { Bar, BarChart, CartesianGrid, XAxis, YAxis, LabelList } from 'recharts';
import { electionResults, candidates } from '@/lib/data';
import { Badge } from '@/components/ui/badge';

const chartConfig = {
  votes: {
    label: 'Votes',
  },
  reed: {
    label: 'Evelyn Reed',
    color: 'hsl(var(--chart-1))',
  },
  tanaka: {
    label: 'Kenji Tanaka',
    color: 'hsl(var(--chart-2))',
  },
  bello: {
    label: 'Aisha Bello',
    color: 'hsl(var(--chart-3))',
  },
  garcia: {
    label: 'Mateo Garcia',
    color: 'hsl(var(--chart-4))',
  },
} satisfies ChartConfig;

export default function ResultsPage() {
    const totalVotes = electionResults.reduce((acc, curr) => acc + curr.votes, 0);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight font-headline">Election Results</h1>
        <p className="text-muted-foreground">Live, anonymous, and aggregated results.</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Overall Vote Distribution</CardTitle>
          <CardDescription>As of {new Date().toLocaleDateString()}</CardDescription>
        </CardHeader>
        <CardContent>
          <ChartContainer config={chartConfig} className="min-h-[300px] w-full">
            <BarChart
              accessibilityLayer
              data={electionResults}
              layout="vertical"
              margin={{ left: 10, right: 50 }}
            >
              <CartesianGrid horizontal={false} />
              <YAxis
                dataKey="name"
                type="category"
                tickLine={false}
                tickMargin={10}
                axisLine={false}
                tickFormatter={(value) => value.split(' ')[0]}
                className="text-muted-foreground"
              />
              <XAxis dataKey="votes" type="number" hide />
              <ChartTooltip
                cursor={false}
                content={<ChartTooltipContent indicator="line" />}
              />
              <Bar dataKey="votes" layout="vertical" radius={5}>
                {electionResults.map((entry) => (
                    <LabelList 
                        key={entry.name}
                        dataKey="votes" 
                        position="right"
                        offset={10}
                        className="fill-foreground font-semibold"
                        formatter={(value: number) => value.toLocaleString()}
                    />
                ))}
              </Bar>
            </BarChart>
          </ChartContainer>
        </CardContent>
         <CardContent>
            <p className="text-center font-semibold text-muted-foreground">Total Votes Cast: {totalVotes.toLocaleString()}</p>
         </CardContent>
      </Card>
      
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {candidates.map((candidate, index) => {
            const result = electionResults.find(r => r.name === candidate.name);
            const percentage = result ? ((result.votes / totalVotes) * 100).toFixed(2) : 0;
            
            return (
                <Card key={candidate.id}>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">{candidate.name}</CardTitle>
                        <Badge variant="secondary">{candidate.party}</Badge>
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">{result?.votes.toLocaleString() || 0} Votes</div>
                        <p className="text-xs text-muted-foreground">{percentage}% of total votes</p>
                    </CardContent>
                </Card>
            )
        })}
      </div>

    </div>
  );
}
