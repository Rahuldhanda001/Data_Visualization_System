import { Link, useLocation } from "react-router-dom";
import { cn } from "@/lib/utils";
import { Database, Layers, GitBranch, BarChart3, Menu, Link2, Network } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";

const navItems = [
  { name: "Array", path: "/array", icon: BarChart3, color: "text-ds-array" },
  { name: "Stack", path: "/stack", icon: Layers, color: "text-ds-stack" },
  { name: "Queue", path: "/queue", icon: Database, color: "text-ds-queue" },
  { name: "Linked List", path: "/linkedlist", icon: Link2, color: "text-ds-linkedlist" },
  { name: "Binary Tree", path: "/tree", icon: GitBranch, color: "text-ds-tree" },
  { name: "Graph", path: "/graph", icon: Network, color: "text-ds-graph" },
];

const NavContent = () => {
  const location = useLocation();

  return (
    <nav className="space-y-2">
      {navItems.map((item) => {
        const Icon = item.icon;
        const isActive = location.pathname === item.path;
        return (
          <Link key={item.path} to={item.path}>
            <div
              className={cn(
                "flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-300",
                isActive
                  ? "bg-gradient-to-r from-primary/20 to-transparent border-l-4 border-primary"
                  : "hover:bg-secondary/50"
              )}
            >
              <Icon className={cn("w-5 h-5", isActive ? "text-primary" : item.color)} />
              <span className={cn("font-medium", isActive && "text-primary")}>
                {item.name}
              </span>
            </div>
          </Link>
        );
      })}
    </nav>
  );
};

export const Navigation = () => {
  return (
    <>
      {/* Desktop Sidebar */}
      <aside className="hidden lg:block w-64 border-r border-border bg-card/50 backdrop-blur-sm min-h-screen p-6">
        <div className="mb-8">
          <h1 className="text-2xl font-bold bg-gradient-primary bg-clip-text text-transparent">
            Data Structures
          </h1>
          <p className="text-sm text-muted-foreground mt-1">Interactive Visualizations</p>
        </div>
        <NavContent />
      </aside>

      {/* Mobile Navigation */}
      <div className="lg:hidden fixed top-0 left-0 right-0 z-50 bg-card/95 backdrop-blur-sm border-b border-border">
        <div className="flex items-center justify-between p-4">
          <h1 className="text-xl font-bold bg-gradient-primary bg-clip-text text-transparent">
            Data Structures
          </h1>
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon">
                <Menu className="w-6 h-6" />
              </Button>
            </SheetTrigger>
            <SheetContent side="left" className="w-64">
              <div className="mb-6">
                <h2 className="text-lg font-semibold">Navigation</h2>
              </div>
              <NavContent />
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </>
  );
};
