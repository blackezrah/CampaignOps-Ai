import { Link, useLocation } from "wouter";
import { useAuth } from "@/context/AuthContext";
import { 
  LayoutDashboard, 
  Megaphone, 
  BarChart3, 
  Settings, 
  LogOut, 
  Bell, 
  Search,
  Plus,
  Bot,
  AlertTriangle,
  TrendingUp,
  Sparkles
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { 
  DropdownMenu, 
  DropdownMenuContent, 
  DropdownMenuItem, 
  DropdownMenuLabel, 
  DropdownMenuSeparator, 
  DropdownMenuTrigger 
} from "@/components/ui/dropdown-menu";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Input } from "@/components/ui/input";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { MOCK_INSIGHTS } from "@/lib/mockData";

export function Layout({ children }: { children: React.ReactNode }) {
  const [location] = useLocation();
  const { user, logout } = useAuth();

  const navItems = [
    { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
    { href: "/campaigns", label: "Campaigns", icon: Megaphone },
    { href: "/analytics", label: "Analytics", icon: BarChart3 },
    { href: "/settings", label: "Settings", icon: Settings },
  ];

  return (
    <div className="min-h-screen bg-background flex font-sans">
      {/* Sidebar */}
      <aside className="w-64 bg-sidebar border-r border-sidebar-border flex flex-col sticky top-0 h-screen">
        <div className="p-6 flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-primary/20 flex items-center justify-center text-primary">
             {/* Logo Placeholder - reusing the icon for now */}
            <Bot className="w-6 h-6" />
          </div>
          <span className="font-heading font-bold text-xl tracking-tight">CampaignOps</span>
        </div>

        <nav className="flex-1 px-4 py-4 space-y-2">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = location === item.href || location.startsWith(item.href + "/");
            
            return (
              <Link key={item.href} href={item.href}>
                <a className={`
                  flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200 group
                  ${isActive 
                    ? "bg-sidebar-accent text-primary font-medium shadow-sm" 
                    : "text-muted-foreground hover:bg-sidebar-accent/50 hover:text-foreground"}
                `}>
                  <Icon className={`w-5 h-5 ${isActive ? "text-primary" : "text-muted-foreground group-hover:text-foreground"}`} />
                  {item.label}
                </a>
              </Link>
            );
          })}
        </nav>

        <div className="p-4 border-t border-sidebar-border">
          <div className="bg-sidebar-accent/50 rounded-xl p-4 mb-4">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center">
                <Bot className="w-4 h-4 text-primary" />
              </div>
              <span className="text-sm font-medium">AI Insights</span>
            </div>
            <p className="text-xs text-muted-foreground mb-3">
              3 new optimization opportunities detected.
            </p>
            
            <Sheet>
              <SheetTrigger asChild>
                <Button size="sm" variant="outline" className="w-full text-xs h-8 bg-background">
                  View Insights
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-[400px] sm:w-[540px]">
                <SheetHeader>
                  <div className="flex items-center gap-2">
                    <Sparkles className="w-5 h-5 text-primary animate-pulse" />
                    <SheetTitle>AI Optimization Insights</SheetTitle>
                  </div>
                  <SheetDescription>
                    Real-time recommendations to improve your campaign performance.
                  </SheetDescription>
                </SheetHeader>
                <div className="mt-6 space-y-4">
                  {MOCK_INSIGHTS.map((insight) => (
                    <div key={insight.id} className="p-4 rounded-lg border border-border bg-card hover:bg-accent/50 transition-colors">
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
                        <div className="flex items-center gap-2 text-xs font-semibold border-t border-border/50 pt-2 mt-2">
                          <span className="text-foreground">Projected Outcome:</span>
                          <span className="text-primary">{insight.metric}</span>
                        </div>
                      )}
                      <div className="flex gap-2 mt-3">
                        <Button size="sm" variant="outline" className="w-full h-8 text-xs">Dismiss</Button>
                        <Button size="sm" className="w-full h-8 text-xs">Apply Fix</Button>
                      </div>
                    </div>
                  ))}
                </div>
              </SheetContent>
            </Sheet>
          </div>

          <div className="flex items-center gap-3 px-2">
            <Avatar className="h-9 w-9 border border-sidebar-border">
              <AvatarImage src={user?.avatar} />
              <AvatarFallback>{user?.name.charAt(0)}</AvatarFallback>
            </Avatar>
            <div className="flex-1 overflow-hidden">
              <p className="text-sm font-medium truncate">{user?.name}</p>
              <p className="text-xs text-muted-foreground truncate capitalize">{user?.role}</p>
            </div>
            <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground hover:text-destructive">
              <LogOut className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col min-w-0 bg-background/50">
        {/* Header */}
        <header className="h-16 border-b border-border/40 bg-background/80 backdrop-blur-md sticky top-0 z-50 flex items-center justify-between px-8">
          <div className="flex items-center gap-4 flex-1 max-w-xl">
            <div className="relative w-full">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input 
                placeholder="Search campaigns, audiences, or insights..." 
                className="pl-10 bg-muted/40 border-transparent focus:bg-background transition-colors"
              />
            </div>
          </div>

          <div className="flex items-center gap-4">
            <Link href="/campaigns/new">
              <Button className="hidden sm:flex gap-2 shadow-lg shadow-primary/20">
                <Plus className="w-4 h-4" />
                New Campaign
              </Button>
            </Link>
            
            <Button variant="ghost" size="icon" className="relative text-muted-foreground hover:text-foreground">
              <Bell className="w-5 h-5" />
              <span className="absolute top-2 right-2 w-2 h-2 bg-destructive rounded-full border-2 border-background"></span>
            </Button>
          </div>
        </header>

        {/* Page Content */}
        <div className="flex-1 p-8 overflow-y-auto">
          <div className="max-w-7xl mx-auto animate-in fade-in duration-500 slide-in-from-bottom-4">
            {children}
          </div>
        </div>
      </main>
    </div>
  );
}
