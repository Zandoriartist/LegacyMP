'use client';

import { PageHeader } from '@/components/layout/page-header';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { StatCard } from '@/components/stat-card';
import { creatorStats, collectorStats, salesData } from '@/lib/data';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Bar, BarChart, ResponsiveContainer, XAxis, YAxis, Tooltip } from 'recharts';
import { ChartContainer, ChartTooltipContent } from '@/components/ui/chart';

export default function StatsPage() {
  const chartConfig = {
    sales: {
      label: "Sales",
      color: "hsl(var(--primary))",
    },
  };

  return (
    <div className="flex flex-col">
      <PageHeader title="Statistics" subtitle="Your performance as a creator and collector." />
      <div className="flex-1 p-6 md:p-8">
        <Tabs defaultValue="creator" className="space-y-4">
          <TabsList>
            <TabsTrigger value="creator">Creator Dashboard</TabsTrigger>
            <TabsTrigger value="collector">Collector Dashboard</TabsTrigger>
          </TabsList>
          
          <TabsContent value="creator" className="space-y-4">
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
              {creatorStats.map(stat => <StatCard key={stat.label} stat={stat} />)}
            </div>
            <Card>
              <CardHeader>
                <CardTitle>Sales Volume</CardTitle>
              </CardHeader>
              <CardContent className="pl-2">
                <ChartContainer config={chartConfig} className="h-[300px] w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={salesData} margin={{ top: 5, right: 20, left: -10, bottom: 5 }}>
                        <XAxis dataKey="date" stroke="hsl(var(--muted-foreground))" fontSize={12} tickLine={false} axisLine={false} />
                        <YAxis stroke="hsl(var(--muted-foreground))" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(value) => `${value/1000}k XLM`} />
                        <Tooltip content={<ChartTooltipContent />} cursor={{ fill: 'hsl(var(--card))' }} />
                        <Bar dataKey="sales" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </ChartContainer>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="collector" className="space-y-4">
             <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                {collectorStats.map(stat => <StatCard key={stat.label} stat={stat} />)}
            </div>
             <Card>
                <CardHeader>
                    <CardTitle>Coming Soon</CardTitle>
                </CardHeader>
                <CardContent>
                    <p className="text-muted-foreground">More detailed collector analytics are on the way.</p>
                </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
