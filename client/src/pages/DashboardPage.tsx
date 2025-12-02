import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { MOCK_CAMPAIGNS, MOCK_INSIGHTS, PERFORMANCE_DATA } from "@/lib/mockData";
import { ArrowUpRight, ArrowDownRight, TrendingUp, Activity, AlertTriangle, Sparkles } from "lucide-react";
import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";

export default function DashboardPage() {
  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
          <p className="text-muted-foreground mt-1">Overview of your campaign performance and AI insights.</p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline">Last 30 Days</Button>
          <Button>Export Report</Button>
        </div>
      </div>

      {/* KPI Grid */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card className="glass-card">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Spend</CardTitle>
            <span className="text-muted-foreground">$</span>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">$25,200</div>
            <p className="text-xs text-muted-foreground flex items-center mt-1">
              <ArrowUpRight className="w-3 h-3 text-green-500 mr-1" />
              <span className="text-green-500 font-medium">+12%</span> from last month
            </p>
          </CardContent>
        </Card>
        <Card className="glass-card">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Conversions</CardTitle>
            <Activity className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">328</div>
            <p className="text-xs text-muted-foreground flex items-center mt-1">
              <ArrowUpRight className="w-3 h-3 text-green-500 mr-1" />
              <span className="text-green-500 font-medium">+4%</span> from last month
            </p>
          </CardContent>
        </Card>
        <Card className="glass-card">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Avg. CTR</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">2.4%</div>
            <p className="text-xs text-muted-foreground flex items-center mt-1">
              <ArrowDownRight className="w-3 h-3 text-destructive mr-1" />
              <span className="text-destructive font-medium">-0.2%</span> from last month
            </p>
          </CardContent>
        </Card>
        <Card className="glass-card">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Overall ROI</CardTitle>
            <span className="text-muted-foreground">%</span>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">320%</div>
            <p className="text-xs text-muted-foreground flex items-center mt-1">
              <ArrowUpRight className="w-3 h-3 text-green-500 mr-1" />
              <span className="text-green-500 font-medium">+15%</span> from last month
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Main Content Split */}
      <div className="grid gap-8 md:grid-cols-7">
        {/* Chart Section */}
        <Card className="col-span-4 glass-panel border-none">
          <CardHeader>
            <CardTitle>Performance Overview</CardTitle>
            <CardDescription>Daily spend vs conversions over time</CardDescription>
          </CardHeader>
          <CardContent className="pl-2">
            <div className="h-[300px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={PERFORMANCE_DATA}>
                  <defs>
                    <linearGradient id="colorSpend" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="hsl(var(--primary))" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="hsl(var(--primary))" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" className="stroke-muted/20" vertical={false} />
                  <XAxis 
                    dataKey="date" 
                    stroke="#888888" 
                    fontSize={12} 
                    tickLine={false} 
                    axisLine={false} 
                  />
                  <YAxis 
                    stroke="#888888" 
                    fontSize={12} 
                    tickLine={false} 
                    axisLine={false} 
                    tickFormatter={(value) => `$${value}`} 
                  />
                  <Tooltip 
                    contentStyle={{ backgroundColor: "hsl(var(--card))", borderColor: "hsl(var(--border))", borderRadius: "8px" }}
                    itemStyle={{ color: "hsl(var(--foreground))" }}
                  />
                  <Area 
                    type="monotone" 
                    dataKey="spend" 
                    stroke="hsl(var(--primary))" 
                    strokeWidth={2}
                    fillOpacity={1} 
                    fill="url(#colorSpend)" 
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        {/* AI Insights Section */}
        <Card className="col-span-3 glass-panel border-none bg-gradient-to-br from-card/50 to-primary/5">
          <CardHeader>
            <div className="flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-primary animate-pulse" />
              <CardTitle>AI Recommendations</CardTitle>
            </div>
            <CardDescription>Actionable intelligence for your campaigns</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {MOCK_INSIGHTS.map((insight) => (
              <div key={insight.id} className="p-4 rounded-lg border border-border/50 bg-card/50 hover:bg-card/80 transition-colors">
                <div className="flex items-start justify-between mb-2">
                  <div className="flex items-center gap-2">
                    {insight.type === 'warning' ? (
                      <AlertTriangle className="w-4 h-4 text-orange-500" />
                    ) : (
                      <TrendingUp className="w-4 h-4 text-green-500" />
                    )}
                    <span className="font-medium text-sm">{insight.title}</span>
                  </div>
                  <span className={`text-xs px-2 py-1 rounded-full font-medium ${
                    insight.impact === 'High' ? 'bg-primary/20 text-primary' : 'bg-muted text-muted-foreground'
                  }`}>
                    {insight.impact} Impact
                  </span>
                </div>
                <p className="text-sm text-muted-foreground mb-3">
                  {insight.description}
                </p>
                {insight.metric && (
                  <div className="flex items-center gap-2 text-xs font-semibold">
                    <span className="text-foreground">Expected Result:</span>
                    <span className="text-primary">{insight.metric}</span>
                  </div>
                )}
              </div>
            ))}
            <Button variant="ghost" className="w-full text-primary hover:text-primary/80 hover:bg-primary/10">
              View All Recommendations
            </Button>
          </CardContent>
        </Card>
      </div>

      {/* Active Campaigns List */}
      <Card className="glass-panel border-none">
        <CardHeader>
          <CardTitle>Active Campaigns</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
             {/* Simple list for now - table later */}
             <div className="rounded-md border border-border/50 overflow-hidden">
               <table className="w-full text-sm text-left">
                 <thead className="bg-muted/50 text-muted-foreground font-medium">
                   <tr>
                     <th className="px-4 py-3">Campaign Name</th>
                     <th className="px-4 py-3">Platform</th>
                     <th className="px-4 py-3">Status</th>
                     <th className="px-4 py-3 text-right">Budget</th>
                     <th className="px-4 py-3 text-right">Spent</th>
                     <th className="px-4 py-3 text-right">ROI</th>
                   </tr>
                 </thead>
                 <tbody className="divide-y divide-border/50">
                   {MOCK_CAMPAIGNS.filter(c => c.status === 'Active').map((campaign) => (
                     <tr key={campaign.id} className="hover:bg-muted/20 transition-colors">
                       <td className="px-4 py-3 font-medium">{campaign.name}</td>
                       <td className="px-4 py-3">
                         <div className="flex gap-1">
                           {campaign.platform.map(p => (
                             <span key={p} className="text-xs px-1.5 py-0.5 bg-background border border-border rounded text-muted-foreground">
                               {p}
                             </span>
                           ))}
                         </div>
                       </td>
                       <td className="px-4 py-3">
                         <span className="inline-flex items-center gap-1.5 px-2 py-1 rounded-full text-xs font-medium bg-green-500/15 text-green-500">
                           <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse"></span>
                           {campaign.status}
                         </span>
                       </td>
                       <td className="px-4 py-3 text-right">${campaign.budget.toLocaleString()}</td>
                       <td className="px-4 py-3 text-right">${campaign.spent.toLocaleString()}</td>
                       <td className="px-4 py-3 text-right font-medium text-green-500">{campaign.roi}%</td>
                     </tr>
                   ))}
                 </tbody>
               </table>
             </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
