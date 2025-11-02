import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import { toast } from "sonner";
import { Link2, Plus, Trash2, ArrowRight } from "lucide-react";

interface ListNode {
  value: number;
  next: ListNode | null;
}

const LinkedList = () => {
  const [inputValue, setInputValue] = useState("");
  const [head, setHead] = useState<ListNode | null>({
    value: 10,
    next: {
      value: 20,
      next: {
        value: 30,
        next: {
          value: 40,
          next: null,
        },
      },
    },
  });

  const listToArray = (node: ListNode | null): number[] => {
    const result: number[] = [];
    let current = node;
    while (current) {
      result.push(current.value);
      current = current.next;
    }
    return result;
  };

  const handleInsertHead = () => {
    const value = parseInt(inputValue);
    if (isNaN(value)) {
      toast.error("Please enter a valid number");
      return;
    }
    const newNode: ListNode = { value, next: head };
    setHead(newNode);
    setInputValue("");
    toast.success(`Inserted ${value} at head`);
  };

  const handleInsertTail = () => {
    const value = parseInt(inputValue);
    if (isNaN(value)) {
      toast.error("Please enter a valid number");
      return;
    }
    const newNode: ListNode = { value, next: null };
    
    if (!head) {
      setHead(newNode);
    } else {
      let current = head;
      while (current.next) {
        current = current.next;
      }
      current.next = newNode;
      setHead({ ...head });
    }
    setInputValue("");
    toast.success(`Inserted ${value} at tail`);
  };

  const handleDelete = (value: number) => {
    if (!head) return;

    if (head.value === value) {
      setHead(head.next);
      toast.success(`Deleted ${value}`);
      return;
    }

    let current = head;
    while (current.next && current.next.value !== value) {
      current = current.next;
    }

    if (current.next) {
      current.next = current.next.next;
      setHead({ ...head });
      toast.success(`Deleted ${value}`);
    }
  };

  const handleClear = () => {
    setHead(null);
    toast.success("List cleared");
  };

  const nodes = listToArray(head);

  return (
    <div className="min-h-screen bg-background p-8 animate-fade-in">
      <div className="max-w-6xl mx-auto">
        <div className="mb-8">
          <h1 className="text-4xl font-bold bg-gradient-linkedlist bg-clip-text text-transparent mb-2">
            Linked List Visualization
          </h1>
          <p className="text-muted-foreground">
            Dynamic data structure with nodes linked via pointers
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            <Card className="p-6 bg-card border-ds-linkedlist/30 shadow-elegant">
              <h2 className="text-xl font-semibold mb-6 text-ds-linkedlist flex items-center gap-2">
                <Link2 className="w-5 h-5" />
                List Structure
              </h2>
              <div className="flex flex-wrap gap-4 min-h-[200px] items-center justify-start overflow-x-auto">
                {nodes.length === 0 ? (
                  <p className="text-muted-foreground">List is empty</p>
                ) : (
                  <>
                    <div className="flex items-center gap-2 text-ds-linkedlist animate-pulse">
                      <span className="text-sm font-semibold">HEAD →</span>
                    </div>
                    {nodes.map((value, index) => (
                      <div key={index} className="flex items-center gap-2 animate-scale-in">
                        <div className="flex flex-col items-center gap-2">
                          <div
                            className={`w-24 h-24 rounded-lg flex flex-col items-center justify-center transition-all duration-300 ${
                              index === 0
                                ? "bg-gradient-linkedlist animate-glow"
                                : "bg-secondary hover:bg-ds-linkedlist/20"
                            }`}
                          >
                            <span className="text-xl font-bold">{value}</span>
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => handleDelete(value)}
                              className="mt-1 h-6 text-xs text-destructive hover:text-destructive"
                            >
                              <Trash2 className="w-3 h-3" />
                            </Button>
                          </div>
                        </div>
                        {index < nodes.length - 1 && (
                          <ArrowRight className="w-6 h-6 text-ds-linkedlist" />
                        )}
                      </div>
                    ))}
                    <div className="flex items-center gap-2 text-muted-foreground">
                      <ArrowRight className="w-6 h-6" />
                      <span className="text-sm">NULL</span>
                    </div>
                  </>
                )}
              </div>
            </Card>

            <Card className="p-6 bg-card border-ds-linkedlist/30 shadow-elegant mt-6">
              <h2 className="text-xl font-semibold mb-4 text-ds-linkedlist">Code Example</h2>
              <pre className="bg-secondary p-4 rounded-lg overflow-x-auto text-sm">
                <code>{`// Linked List Node
class Node {
  value: number;
  next: Node | null;
}

// Insert at head: O(1)
function insertHead(head, value) {
  const newNode = new Node(value);
  newNode.next = head;
  return newNode;
}

// Insert at tail: O(n)
function insertTail(head, value) {
  const newNode = new Node(value);
  if (!head) return newNode;
  
  let current = head;
  while (current.next) {
    current = current.next;
  }
  current.next = newNode;
  return head;
}

// Delete: O(n)
function deleteNode(head, value) {
  if (head.value === value) {
    return head.next;
  }
  
  let current = head;
  while (current.next && current.next.value !== value) {
    current = current.next;
  }
  if (current.next) {
    current.next = current.next.next;
  }
  return head;
}`}</code>
              </pre>
            </Card>
          </div>

          <div className="space-y-6">
            <Card className="p-6 bg-card border-ds-linkedlist/30 shadow-elegant">
              <h3 className="text-lg font-semibold mb-4 text-ds-linkedlist flex items-center gap-2">
                <Plus className="w-5 h-5" />
                Insert Operations
              </h3>
              <div className="space-y-3">
                <Input
                  type="number"
                  placeholder="Enter value"
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && handleInsertHead()}
                  className="bg-secondary border-ds-linkedlist/30"
                />
                <Button
                  onClick={handleInsertHead}
                  className="w-full bg-gradient-linkedlist hover:opacity-90"
                >
                  Insert at Head
                </Button>
                <Button
                  onClick={handleInsertTail}
                  variant="secondary"
                  className="w-full"
                >
                  Insert at Tail
                </Button>
                <Button
                  onClick={handleClear}
                  variant="destructive"
                  className="w-full"
                >
                  <Trash2 className="w-4 h-4 mr-2" />
                  Clear List
                </Button>
              </div>
            </Card>

            <Card className="p-6 bg-card border-ds-linkedlist/30 shadow-elegant">
              <h3 className="text-lg font-semibold mb-3 text-ds-linkedlist">List Info</h3>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Size:</span>
                  <span className="font-mono text-ds-linkedlist">{nodes.length}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Head:</span>
                  <span className="font-mono text-ds-linkedlist">
                    {head ? head.value : "NULL"}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Tail:</span>
                  <span className="font-mono text-ds-linkedlist">
                    {nodes.length > 0 ? nodes[nodes.length - 1] : "NULL"}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Empty:</span>
                  <span className="font-mono text-ds-linkedlist">
                    {!head ? "Yes" : "No"}
                  </span>
                </div>
              </div>
            </Card>

            <Card className="p-6 bg-card border-ds-linkedlist/30 shadow-elegant">
              <h3 className="text-lg font-semibold mb-3 text-ds-linkedlist">Time Complexity</h3>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Insert Head:</span>
                  <span className="font-mono text-ds-linkedlist">O(1)</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Insert Tail:</span>
                  <span className="font-mono text-ds-linkedlist">O(n)</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Delete:</span>
                  <span className="font-mono text-ds-linkedlist">O(n)</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Search:</span>
                  <span className="font-mono text-ds-linkedlist">O(n)</span>
                </div>
              </div>
            </Card>

            <Card className="p-6 bg-card border-ds-linkedlist/30 shadow-elegant">
              <h3 className="text-lg font-semibold mb-3 text-ds-linkedlist">Advantages</h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>• Dynamic size allocation</li>
                <li>• Efficient insertion/deletion at head</li>
                <li>• No wasted memory</li>
                <li>• Easy to implement stacks & queues</li>
              </ul>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LinkedList;
