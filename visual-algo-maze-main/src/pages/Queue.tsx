import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import { toast } from "sonner";
import { ArrowRight, ArrowLeft } from "lucide-react";

const Queue = () => {
  const [queue, setQueue] = useState<number[]>([5, 10, 15, 20]);
  const [inputValue, setInputValue] = useState("");

  const handleEnqueue = () => {
    const value = parseInt(inputValue);
    if (isNaN(value)) {
      toast.error("Please enter a valid number");
      return;
    }
    setQueue([...queue, value]);
    setInputValue("");
    toast.success(`Enqueued ${value}`);
  };

  const handleDequeue = () => {
    if (queue.length === 0) {
      toast.error("Queue is empty!");
      return;
    }
    const dequeuedValue = queue[0];
    setQueue(queue.slice(1));
    toast.success(`Dequeued ${dequeuedValue}`);
  };

  const handlePeek = () => {
    if (queue.length === 0) {
      toast.error("Queue is empty!");
      return;
    }
    toast.info(`Front element: ${queue[0]}`);
  };

  return (
    <div className="min-h-screen bg-background p-8 animate-fade-in">
      <div className="max-w-6xl mx-auto">
        <div className="mb-8">
          <h1 className="text-4xl font-bold bg-gradient-queue bg-clip-text text-transparent mb-2">
            Queue Visualization
          </h1>
          <p className="text-muted-foreground">
            FIFO (First In First Out) data structure
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            <Card className="p-6 bg-card border-ds-queue/30 shadow-elegant">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-semibold text-ds-queue flex items-center gap-2">
                  <ArrowRight className="w-5 h-5" />
                  Queue Structure
                </h2>
                <div className="flex items-center gap-4 text-sm">
                  <span className="text-muted-foreground">Front →</span>
                  <span className="text-muted-foreground">← Rear</span>
                </div>
              </div>
              <div className="flex gap-3 min-h-[200px] items-center justify-center overflow-x-auto pb-4">
                {queue.length === 0 ? (
                  <p className="text-muted-foreground">Queue is empty</p>
                ) : (
                  <>
                    <div className="flex items-center gap-2 text-ds-queue animate-pulse">
                      <ArrowLeft className="w-6 h-6" />
                      <span className="text-sm font-semibold">FRONT</span>
                    </div>
                    {queue.map((value, index) => (
                      <div
                        key={index}
                        className={`min-w-[100px] h-24 rounded-lg flex items-center justify-center text-xl font-bold transition-all duration-300 animate-slide-up ${
                          index === 0
                            ? "bg-gradient-queue scale-105 animate-glow"
                            : "bg-secondary"
                        }`}
                      >
                        {value}
                      </div>
                    ))}
                    <div className="flex items-center gap-2 text-ds-queue animate-pulse">
                      <span className="text-sm font-semibold">REAR</span>
                      <ArrowRight className="w-6 h-6" />
                    </div>
                  </>
                )}
              </div>
            </Card>

            <Card className="p-6 bg-card border-ds-queue/30 shadow-elegant mt-6">
              <h2 className="text-xl font-semibold mb-4 text-ds-queue">Code Example</h2>
              <pre className="bg-secondary p-4 rounded-lg overflow-x-auto text-sm">
                <code>{`// Queue operations
const queue = [${queue.join(", ")}];

// Enqueue: O(1)
queue.push(newValue);

// Dequeue: O(n) - requires shifting
const value = queue.shift();

// Peek: O(1)
const front = queue[0];

// isEmpty: O(1)
const empty = queue.length === 0;`}</code>
              </pre>
            </Card>
          </div>

          <div className="space-y-6">
            <Card className="p-6 bg-card border-ds-queue/30 shadow-elegant">
              <h3 className="text-lg font-semibold mb-4 text-ds-queue">Operations</h3>
              <div className="space-y-3">
                <Input
                  type="number"
                  placeholder="Enter value"
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && handleEnqueue()}
                  className="bg-secondary border-ds-queue/30"
                />
                <Button
                  onClick={handleEnqueue}
                  className="w-full bg-gradient-queue hover:opacity-90"
                >
                  Enqueue
                </Button>
                <Button
                  onClick={handleDequeue}
                  variant="secondary"
                  className="w-full"
                >
                  Dequeue
                </Button>
                <Button
                  onClick={handlePeek}
                  variant="outline"
                  className="w-full border-ds-queue/30"
                >
                  Peek Front
                </Button>
              </div>
            </Card>

            <Card className="p-6 bg-card border-ds-queue/30 shadow-elegant">
              <h3 className="text-lg font-semibold mb-3 text-ds-queue">Queue Info</h3>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Size:</span>
                  <span className="font-mono text-ds-queue">{queue.length}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Front:</span>
                  <span className="font-mono text-ds-queue">
                    {queue.length > 0 ? queue[0] : "N/A"}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Rear:</span>
                  <span className="font-mono text-ds-queue">
                    {queue.length > 0 ? queue[queue.length - 1] : "N/A"}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Empty:</span>
                  <span className="font-mono text-ds-queue">
                    {queue.length === 0 ? "Yes" : "No"}
                  </span>
                </div>
              </div>
            </Card>

            <Card className="p-6 bg-card border-ds-queue/30 shadow-elegant">
              <h3 className="text-lg font-semibold mb-3 text-ds-queue">Time Complexity</h3>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Enqueue:</span>
                  <span className="font-mono text-ds-queue">O(1)</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Dequeue:</span>
                  <span className="font-mono text-ds-queue">O(n)</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Peek:</span>
                  <span className="font-mono text-ds-queue">O(1)</span>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Queue;
