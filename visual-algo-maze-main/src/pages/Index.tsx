import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Card } from "@/components/ui/card";
import { Database, Layers, GitBranch, BarChart3, Code2, Zap, Link2, Network } from "lucide-react";
import { cn } from "@/lib/utils";

const Index = () => {
  const navigate = useNavigate();

  useEffect(() => {
    // Auto-redirect to array page after a brief moment
    const timer = setTimeout(() => {
      navigate("/array");
    }, 2000);

    return () => clearTimeout(timer);
  }, [navigate]);

  const features = [
    {
      icon: BarChart3,
      title: "Arrays",
      description: "Linear data structures with contiguous memory",
      color: "text-ds-array",
    },
    {
      icon: Layers,
      title: "Stacks",
      description: "LIFO (Last In First Out) operations",
      color: "text-ds-stack",
    },
    {
      icon: Database,
      title: "Queues",
      description: "FIFO (First In First Out) operations",
      color: "text-ds-queue",
    },
    {
      icon: Link2,
      title: "Linked List",
      description: "Dynamic nodes linked via pointers",
      color: "text-ds-linkedlist",
    },
    {
      icon: GitBranch,
      title: "Binary Trees",
      description: "Hierarchical data organization",
      color: "text-ds-tree",
    },
    {
      icon: Network,
      title: "Graph",
      description: "Network of vertices and edges",
      color: "text-ds-graph",
    },
  ];

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-8">
      <div className="max-w-6xl mx-auto w-full animate-fade-in">
        <div className="text-center mb-12">
          <div className="flex items-center justify-center gap-3 mb-4">
            <Code2 className="w-12 h-12 text-primary animate-pulse" />
            <h1 className="text-5xl font-bold bg-gradient-primary bg-clip-text text-transparent">
              Data Structure Visualizer
            </h1>
          </div>
          <p className="text-xl text-muted-foreground mb-2">
            Interactive visualizations for learning data structures
          </p>
          <div className="flex items-center justify-center gap-2 text-sm text-muted-foreground">
            <Zap className="w-4 h-4 text-primary" />
            <span>Redirecting to Array visualization...</span>
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <Card
                key={index}
                className="p-6 bg-card border-border hover:border-primary/50 transition-all duration-300 cursor-pointer hover:scale-105 animate-scale-in"
                style={{ animationDelay: `${index * 0.1}s` }}
                onClick={() => navigate(`/${feature.title.toLowerCase().split(" ")[0]}`)}
              >
                <div className="flex items-start gap-4">
                  <div className={cn("p-3 rounded-lg bg-secondary", feature.color)}>
                    <Icon className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold mb-2">{feature.title}</h3>
                    <p className="text-sm text-muted-foreground">{feature.description}</p>
                  </div>
                </div>
              </Card>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default Index;
