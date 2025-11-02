import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import { toast } from "sonner";
import { Network, Plus, Trash2 } from "lucide-react";

interface GraphNode {
  id: string;
  x: number;
  y: number;
}

interface Edge {
  from: string;
  to: string;
}

const Graph = () => {
  const [nodes, setNodes] = useState<GraphNode[]>([
    { id: "A", x: 200, y: 100 },
    { id: "B", x: 100, y: 250 },
    { id: "C", x: 300, y: 250 },
    { id: "D", x: 200, y: 400 },
  ]);
  const [edges, setEdges] = useState<Edge[]>([
    { from: "A", to: "B" },
    { from: "A", to: "C" },
    { from: "B", to: "D" },
    { from: "C", to: "D" },
  ]);
  const [newNodeId, setNewNodeId] = useState("");
  const [fromNode, setFromNode] = useState("");
  const [toNode, setToNode] = useState("");

  const handleAddNode = () => {
    if (!newNodeId.trim()) {
      toast.error("Please enter a node ID");
      return;
    }
    if (nodes.find((n) => n.id === newNodeId.toUpperCase())) {
      toast.error("Node already exists");
      return;
    }
    const newNode: GraphNode = {
      id: newNodeId.toUpperCase(),
      x: Math.random() * 300 + 50,
      y: Math.random() * 300 + 50,
    };
    setNodes([...nodes, newNode]);
    setNewNodeId("");
    toast.success(`Added node ${newNode.id}`);
  };

  const handleAddEdge = () => {
    const from = fromNode.toUpperCase();
    const to = toNode.toUpperCase();
    
    if (!from || !to) {
      toast.error("Please enter both nodes");
      return;
    }
    if (!nodes.find((n) => n.id === from) || !nodes.find((n) => n.id === to)) {
      toast.error("One or both nodes don't exist");
      return;
    }
    if (edges.find((e) => e.from === from && e.to === to)) {
      toast.error("Edge already exists");
      return;
    }
    setEdges([...edges, { from, to }]);
    setFromNode("");
    setToNode("");
    toast.success(`Added edge ${from} → ${to}`);
  };

  const handleDeleteNode = (id: string) => {
    setNodes(nodes.filter((n) => n.id !== id));
    setEdges(edges.filter((e) => e.from !== id && e.to !== id));
    toast.success(`Deleted node ${id}`);
  };

  const handleClear = () => {
    setNodes([]);
    setEdges([]);
    toast.success("Graph cleared");
  };

  const getAdjacencyList = () => {
    const adjList: { [key: string]: string[] } = {};
    nodes.forEach((node) => {
      adjList[node.id] = [];
    });
    edges.forEach((edge) => {
      if (adjList[edge.from]) {
        adjList[edge.from].push(edge.to);
      }
    });
    return adjList;
  };

  const adjacencyList = getAdjacencyList();

  return (
    <div className="min-h-screen bg-background p-8 animate-fade-in">
      <div className="max-w-6xl mx-auto">
        <div className="mb-8">
          <h1 className="text-4xl font-bold bg-gradient-graph bg-clip-text text-transparent mb-2">
            Graph Visualization
          </h1>
          <p className="text-muted-foreground">
            Network of vertices connected by edges
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-6">
            <Card className="p-6 bg-card border-ds-graph/30 shadow-elegant">
              <h2 className="text-xl font-semibold mb-6 text-ds-graph flex items-center gap-2">
                <Network className="w-5 h-5" />
                Graph Structure
              </h2>
              <div className="relative bg-secondary rounded-lg" style={{ height: "500px" }}>
                <svg width="100%" height="100%">
                  {/* Draw edges */}
                  {edges.map((edge, index) => {
                    const fromNode = nodes.find((n) => n.id === edge.from);
                    const toNode = nodes.find((n) => n.id === edge.to);
                    if (!fromNode || !toNode) return null;
                    return (
                      <g key={index}>
                        <line
                          x1={fromNode.x}
                          y1={fromNode.y}
                          x2={toNode.x}
                          y2={toNode.y}
                          stroke="hsl(var(--ds-graph))"
                          strokeWidth="2"
                          className="opacity-60"
                        />
                        {/* Arrow head */}
                        <polygon
                          points={`${toNode.x},${toNode.y} ${toNode.x - 8},${toNode.y - 5} ${toNode.x - 8},${toNode.y + 5}`}
                          fill="hsl(var(--ds-graph))"
                          className="opacity-60"
                          transform={`rotate(${
                            (Math.atan2(toNode.y - fromNode.y, toNode.x - fromNode.x) * 180) / Math.PI
                          } ${toNode.x} ${toNode.y})`}
                        />
                      </g>
                    );
                  })}
                  
                  {/* Draw nodes */}
                  {nodes.map((node, index) => (
                    <g key={node.id} className="animate-scale-in">
                      <circle
                        cx={node.x}
                        cy={node.y}
                        r="30"
                        className="fill-ds-graph cursor-pointer hover:opacity-80 transition-opacity"
                        onClick={() => handleDeleteNode(node.id)}
                      />
                      <text
                        x={node.x}
                        y={node.y}
                        textAnchor="middle"
                        dominantBaseline="middle"
                        className="text-xl font-bold fill-background pointer-events-none"
                      >
                        {node.id}
                      </text>
                    </g>
                  ))}
                </svg>
                {nodes.length === 0 && (
                  <div className="absolute inset-0 flex items-center justify-center">
                    <p className="text-muted-foreground">Graph is empty</p>
                  </div>
                )}
              </div>
            </Card>

            <Card className="p-6 bg-card border-ds-graph/30 shadow-elegant">
              <h2 className="text-xl font-semibold mb-4 text-ds-graph">Adjacency List</h2>
              <div className="bg-secondary p-4 rounded-lg max-h-40 overflow-y-auto">
                {Object.keys(adjacencyList).length === 0 ? (
                  <p className="text-muted-foreground text-sm">No nodes in graph</p>
                ) : (
                  <div className="space-y-1 text-sm font-mono">
                    {Object.entries(adjacencyList).map(([node, neighbors]) => (
                      <div key={node}>
                        <span className="text-ds-graph font-bold">{node}</span>
                        {" → "}
                        <span className="text-foreground">
                          [{neighbors.length > 0 ? neighbors.join(", ") : ""}]
                        </span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </Card>

            <Card className="p-6 bg-card border-ds-graph/30 shadow-elegant">
              <h2 className="text-xl font-semibold mb-4 text-ds-graph">Code Example</h2>
              <pre className="bg-secondary p-4 rounded-lg overflow-x-auto text-sm">
                <code>{`// Graph using adjacency list
class Graph {
  adjacencyList: Map<string, string[]>;
  
  constructor() {
    this.adjacencyList = new Map();
  }
  
  // Add vertex: O(1)
  addVertex(vertex) {
    if (!this.adjacencyList.has(vertex)) {
      this.adjacencyList.set(vertex, []);
    }
  }
  
  // Add edge: O(1)
  addEdge(from, to) {
    this.adjacencyList.get(from)?.push(to);
  }
  
  // DFS traversal: O(V + E)
  dfs(start) {
    const visited = new Set();
    const result = [];
    
    const traverse = (vertex) => {
      visited.add(vertex);
      result.push(vertex);
      
      this.adjacencyList.get(vertex)?.forEach(neighbor => {
        if (!visited.has(neighbor)) {
          traverse(neighbor);
        }
      });
    };
    
    traverse(start);
    return result;
  }
}`}</code>
              </pre>
            </Card>
          </div>

          <div className="space-y-6">
            <Card className="p-6 bg-card border-ds-graph/30 shadow-elegant">
              <h3 className="text-lg font-semibold mb-4 text-ds-graph flex items-center gap-2">
                <Plus className="w-5 h-5" />
                Add Vertex
              </h3>
              <div className="space-y-3">
                <Input
                  type="text"
                  placeholder="Node ID (e.g., E)"
                  value={newNodeId}
                  onChange={(e) => setNewNodeId(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && handleAddNode()}
                  className="bg-secondary border-ds-graph/30"
                />
                <Button
                  onClick={handleAddNode}
                  className="w-full bg-gradient-graph hover:opacity-90"
                >
                  Add Node
                </Button>
              </div>
            </Card>

            <Card className="p-6 bg-card border-ds-graph/30 shadow-elegant">
              <h3 className="text-lg font-semibold mb-4 text-ds-graph">Add Edge</h3>
              <div className="space-y-3">
                <Input
                  type="text"
                  placeholder="From node"
                  value={fromNode}
                  onChange={(e) => setFromNode(e.target.value)}
                  className="bg-secondary border-ds-graph/30"
                />
                <Input
                  type="text"
                  placeholder="To node"
                  value={toNode}
                  onChange={(e) => setToNode(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && handleAddEdge()}
                  className="bg-secondary border-ds-graph/30"
                />
                <Button
                  onClick={handleAddEdge}
                  variant="secondary"
                  className="w-full"
                >
                  Add Edge
                </Button>
              </div>
            </Card>

            <Card className="p-6 bg-card border-ds-graph/30 shadow-elegant">
              <h3 className="text-lg font-semibold mb-3 text-ds-graph">Graph Info</h3>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Vertices:</span>
                  <span className="font-mono text-ds-graph">{nodes.length}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Edges:</span>
                  <span className="font-mono text-ds-graph">{edges.length}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Type:</span>
                  <span className="font-mono text-ds-graph">Directed</span>
                </div>
              </div>
              <Button
                onClick={handleClear}
                variant="destructive"
                className="w-full mt-4"
              >
                <Trash2 className="w-4 h-4 mr-2" />
                Clear Graph
              </Button>
            </Card>

            <Card className="p-6 bg-card border-ds-graph/30 shadow-elegant">
              <h3 className="text-lg font-semibold mb-3 text-ds-graph">Common Algorithms</h3>
              <div className="space-y-2 text-sm">
                <div className="flex flex-col gap-1">
                  <span className="text-muted-foreground">DFS:</span>
                  <span className="text-xs">Depth-First Search - O(V+E)</span>
                </div>
                <div className="flex flex-col gap-1">
                  <span className="text-muted-foreground">BFS:</span>
                  <span className="text-xs">Breadth-First Search - O(V+E)</span>
                </div>
                <div className="flex flex-col gap-1">
                  <span className="text-muted-foreground">Dijkstra:</span>
                  <span className="text-xs">Shortest Path - O(E log V)</span>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Graph;
