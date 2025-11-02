import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import { toast } from "sonner";
import { GitBranch, Plus, Trash2 } from "lucide-react";

interface TreeNode {
  value: number;
  left: TreeNode | null;
  right: TreeNode | null;
}

const BinaryTree = () => {
  const [inputValue, setInputValue] = useState("");
  const [tree, setTree] = useState<TreeNode | null>({
    value: 50,
    left: {
      value: 30,
      left: { value: 20, left: null, right: null },
      right: { value: 40, left: null, right: null },
    },
    right: {
      value: 70,
      left: { value: 60, left: null, right: null },
      right: { value: 80, left: null, right: null },
    },
  });

  const insertNode = (root: TreeNode | null, value: number): TreeNode => {
    if (!root) {
      return { value, left: null, right: null };
    }
    if (value < root.value) {
      root.left = insertNode(root.left, value);
    } else if (value > root.value) {
      root.right = insertNode(root.right, value);
    }
    return root;
  };

  const handleInsert = () => {
    const value = parseInt(inputValue);
    if (isNaN(value)) {
      toast.error("Please enter a valid number");
      return;
    }
    setTree((prevTree) => insertNode(prevTree, value));
    setInputValue("");
    toast.success(`Inserted ${value} into tree`);
  };

  const handleClear = () => {
    setTree(null);
    toast.success("Tree cleared");
  };

  const renderTree = (node: TreeNode | null, level: number = 0): JSX.Element | null => {
    if (!node) return null;

    return (
      <div className="flex flex-col items-center gap-4 animate-scale-in">
        <div
          className={`w-16 h-16 rounded-full flex items-center justify-center text-lg font-bold transition-all duration-300 ${
            level === 0
              ? "bg-gradient-tree scale-110 animate-glow"
              : "bg-secondary hover:bg-ds-tree/20"
          }`}
        >
          {node.value}
        </div>
        {(node.left || node.right) && (
          <div className="flex gap-8">
            <div className="flex flex-col items-center">
              {node.left && (
                <>
                  <div className="w-px h-8 bg-ds-tree/30" />
                  {renderTree(node.left, level + 1)}
                </>
              )}
            </div>
            <div className="flex flex-col items-center">
              {node.right && (
                <>
                  <div className="w-px h-8 bg-ds-tree/30" />
                  {renderTree(node.right, level + 1)}
                </>
              )}
            </div>
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-background p-8 animate-fade-in">
      <div className="max-w-6xl mx-auto">
        <div className="mb-8">
          <h1 className="text-4xl font-bold bg-gradient-tree bg-clip-text text-transparent mb-2">
            Binary Search Tree
          </h1>
          <p className="text-muted-foreground">
            Hierarchical data structure with left subtree &lt; root &lt; right subtree
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            <Card className="p-6 bg-card border-ds-tree/30 shadow-elegant">
              <h2 className="text-xl font-semibold mb-6 text-ds-tree flex items-center gap-2">
                <GitBranch className="w-5 h-5" />
                Tree Structure
              </h2>
              <div className="min-h-[400px] flex items-start justify-center overflow-x-auto pb-4">
                {tree ? (
                  renderTree(tree)
                ) : (
                  <p className="text-muted-foreground mt-20">Tree is empty</p>
                )}
              </div>
            </Card>

            <Card className="p-6 bg-card border-ds-tree/30 shadow-elegant mt-6">
              <h2 className="text-xl font-semibold mb-4 text-ds-tree">Code Example</h2>
              <pre className="bg-secondary p-4 rounded-lg overflow-x-auto text-sm">
                <code>{`// Binary Search Tree operations
class TreeNode {
  value: number;
  left: TreeNode | null;
  right: TreeNode | null;
}

// Insert: O(log n) average, O(n) worst
function insert(root, value) {
  if (!root) return new TreeNode(value);
  if (value < root.value) {
    root.left = insert(root.left, value);
  } else {
    root.right = insert(root.right, value);
  }
  return root;
}

// Search: O(log n) average, O(n) worst
function search(root, value) {
  if (!root || root.value === value) return root;
  if (value < root.value) {
    return search(root.left, value);
  }
  return search(root.right, value);
}`}</code>
              </pre>
            </Card>
          </div>

          <div className="space-y-6">
            <Card className="p-6 bg-card border-ds-tree/30 shadow-elegant">
              <h3 className="text-lg font-semibold mb-4 text-ds-tree flex items-center gap-2">
                <Plus className="w-5 h-5" />
                Insert Node
              </h3>
              <div className="space-y-3">
                <Input
                  type="number"
                  placeholder="Enter value"
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && handleInsert()}
                  className="bg-secondary border-ds-tree/30"
                />
                <Button
                  onClick={handleInsert}
                  className="w-full bg-gradient-tree hover:opacity-90"
                >
                  Insert
                </Button>
                <Button
                  onClick={handleClear}
                  variant="destructive"
                  className="w-full"
                >
                  <Trash2 className="w-4 h-4 mr-2" />
                  Clear Tree
                </Button>
              </div>
            </Card>

            <Card className="p-6 bg-card border-ds-tree/30 shadow-elegant">
              <h3 className="text-lg font-semibold mb-3 text-ds-tree">Properties</h3>
              <div className="space-y-2 text-sm">
                <div className="flex flex-col gap-1">
                  <span className="text-muted-foreground">Binary Search Tree:</span>
                  <span className="text-xs">Left subtree &lt; Node &lt; Right subtree</span>
                </div>
                <div className="flex flex-col gap-1">
                  <span className="text-muted-foreground">Balanced Tree:</span>
                  <span className="text-xs">Height difference ≤ 1 for all nodes</span>
                </div>
              </div>
            </Card>

            <Card className="p-6 bg-card border-ds-tree/30 shadow-elegant">
              <h3 className="text-lg font-semibold mb-3 text-ds-tree">Time Complexity</h3>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Search:</span>
                  <span className="font-mono text-ds-tree">O(log n)</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Insert:</span>
                  <span className="font-mono text-ds-tree">O(log n)</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Delete:</span>
                  <span className="font-mono text-ds-tree">O(log n)</span>
                </div>
                <div className="text-xs text-muted-foreground mt-2">
                  * Average case for balanced tree
                </div>
              </div>
            </Card>

            <Card className="p-6 bg-card border-ds-tree/30 shadow-elegant">
              <h3 className="text-lg font-semibold mb-3 text-ds-tree">Traversals</h3>
              <div className="space-y-2 text-sm">
                <div className="flex flex-col gap-1">
                  <span className="text-muted-foreground">In-order:</span>
                  <span className="text-xs">Left → Root → Right</span>
                </div>
                <div className="flex flex-col gap-1">
                  <span className="text-muted-foreground">Pre-order:</span>
                  <span className="text-xs">Root → Left → Right</span>
                </div>
                <div className="flex flex-col gap-1">
                  <span className="text-muted-foreground">Post-order:</span>
                  <span className="text-xs">Left → Right → Root</span>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BinaryTree;
