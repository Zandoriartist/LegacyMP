import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import type { Stat } from "@/lib/types"
import { ArrowDown, ArrowUp } from "lucide-react"

export function StatCard({ stat }: { stat: Stat }) {
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium text-muted-foreground">
          {stat.label}
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="text-2xl font-bold">{stat.value}</div>
        {stat.change && (
           <p className="text-xs text-muted-foreground flex items-center">
            {stat.changeType === 'positive' ? <ArrowUp className="h-4 w-4 mr-1 text-primary"/> : <ArrowDown className="h-4 w-4 mr-1 text-destructive"/>}
            <span className={stat.changeType === 'positive' ? 'text-primary' : 'text-destructive'}>
                {stat.change}
            </span>
             {' '}vs last month
          </p>
        )}
      </CardContent>
    </Card>
  )
}
