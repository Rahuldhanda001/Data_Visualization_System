import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import { toast } from "sonner";
import { ArrowDown, ArrowUp } from "lucide-react";

const Stack = () => {
  const [stack, setStack] = useState<number[]>([10, 20, 30, 40]);
  const [inputValue, setInputValue] = useState("");

  const handlePush = () => {
    const value = parseInt(inputValue);
    if (isNaN(value)) {
      toast.error("Please enter a valid number");
      return;
    }
    setStack([...stack, value]);
    setInputValue("");
    toast.success(`Pushed ${value} onto stack`);
  };

  const handlePop = () => {
    if (stack.length === 0) {
      toast.error("Stack is empty!");
      return;
    }
    const poppedValue = stack[stack.length - 1];
    setStack(stack.slice(0, -1));
    toast.success(`Popped ${poppedValue} from stack`);
  };

  const handlePeek = () => {
    if (stack.length === 0) {
      toast.error("Stack is empty!");
      return;
    }
    toast.info(`Top element: ${stack[stack.length - 1]}`);
  };

  return (
    <div className="min-h-screen bg-background p-8 animate-fade-in">
      <div className="max-w-6xl mx-auto">
        <div className="mb-8">
          <h1 className="text-4xl font-bold bg-gradient-stack bg-clip-text text-transparent mb-2">
            Stack Visualization
          </h1>
          <p className="text-muted-foreground">
            LIFO (Last In First Out) data structure
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            <Card className="p-6 bg-card border-ds-stack/30 shadow-elegant">
              <h2 className="text-xl font-semibold mb-6 text-ds-stack flex items-center gap-2">
                <ArrowUp className="w-5 h-5" />
                Stack Structure
              </h2>
              <div className="flex flex-col-reverse gap-3 min-h-[300px] justify-start items-center">
                {stack.length === 0 ? (
                  <p className="text-muted-foreground">Stack is empty</p>
                ) : (
                  stack.map((value, index) => (
                    <div
                      key={index}
                      className={`w-64 h-16 rounded-lg flex items-center justify-between px-6 text-xl font-bold transition-all duration-300 animate-slide-down ${
                        index === stack.length - 1
                          ? "bg-gradient-stack scale-105 animate-glow"
                          : "bg-secondary"
                      }`}
                    >
                      <span>{value}</span>
                      {index === stack.length - 1 && (
                        <span className="text-sm font-normal opacity-75">← TOP</span>
                      )}
                    </div>
                  ))
                )}
              </div>
            </Card>

            <Card className="p-6 bg-card border-ds-stack/30 shadow-elegant mt-6">
              <h2 className="text-xl font-semibold mb-4 text-ds-stack">Code Example</h2>
              <pre className="bg-secondary p-4 rounded-lg overflow-x-auto text-sm">
                <code>{`// Stack operations
const stack = [${stack.join(", ")}];

// Push: O(1)
stack.push(newValue);

// Pop: O(1)
const value = stack.pop();

// Peek: O(1)
const top = stack[stack.length - 1];

// isEmpty: O(1)
const empty = stack.length === 0;`}</code>
              </pre>
            </Card>
          </div>

          <div className="space-y-6">
            <Card className="p-6 bg-card border-ds-stack/30 shadow-elegant">
              <h3 className="text-lg font-semibold mb-4 text-ds-stack flex items-center gap-2">
                <ArrowDown className="w-5 h-5" />
                Operations
              </h3>
              <div className="space-y-3">
                <Input
                  type="number"
                  placeholder="Enter value"
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && handlePush()}
                  className="bg-secondary border-ds-stack/30"
                />
                <Button
                  onClick={handlePush}
                  className="w-full bg-gradient-stack hover:opacity-90"
                >
                  Push
                </Button>
                <Button
                  onClick={handlePop}
                  variant="secondary"
                  className="w-full"
                >
                  Pop
                </Button>
                <Button
                  onClick={handlePeek}
                  variant="outline"
                  className="w-full border-ds-stack/30"
                >
                  Peek
                </Button>
              </div>
            </Card>

            <Card className="p-6 bg-card border-ds-stack/30 shadow-elegant">
              <h3 className="text-lg font-semibold mb-3 text-ds-stack">Stack Info</h3>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Size:</span>
                  <span className="font-mono text-ds-stack">{stack.length}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Top:</span>
                  <span className="font-mono text-ds-stack">
                    {stack.length > 0 ? stack[stack.length - 1] : "N/A"}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Empty:</span>
                  <span className="font-mono text-ds-stack">
                    {stack.length === 0 ? "Yes" : "No"}
                  </span>
                </div>
              </div>
            </Card>

            <Card className="p-6 bg-card border-ds-stack/30 shadow-elegant">
              <h3 className="text-lg font-semibold mb-3 text-ds-stack">Time Complexity</h3>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Push:</span>
                  <span className="font-mono text-ds-stack">O(1)</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Pop:</span>
                  <span className="font-mono text-ds-stack">O(1)</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Peek:</span>
                  <span className="font-mono text-ds-stack">O(1)</span>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Stack;
