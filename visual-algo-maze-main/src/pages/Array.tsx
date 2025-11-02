import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import { toast } from "sonner";
import { Plus, Trash2, Search } from "lucide-react";

const Array = () => {
  const [array, setArray] = useState<number[]>([5, 12, 8, 23, 15, 7]);
  const [inputValue, setInputValue] = useState("");
  const [searchValue, setSearchValue] = useState("");
  const [highlightedIndex, setHighlightedIndex] = useState<number | null>(null);

  const handleInsert = () => {
    const value = parseInt(inputValue);
    if (isNaN(value)) {
      toast.error("Please enter a valid number");
      return;
    }
    setArray([...array, value]);
    setInputValue("");
    toast.success(`Inserted ${value} into array`);
  };

  const handleDelete = (index: number) => {
    const newArray = array.filter((_, i) => i !== index);
    setArray(newArray);
    toast.success("Element deleted");
  };

  const handleSearch = () => {
    const value = parseInt(searchValue);
    if (isNaN(value)) {
      toast.error("Please enter a valid number");
      return;
    }
    const index = array.indexOf(value);
    if (index !== -1) {
      setHighlightedIndex(index);
      toast.success(`Found ${value} at index ${index}`);
      setTimeout(() => setHighlightedIndex(null), 2000);
    } else {
      toast.error(`${value} not found in array`);
    }
  };

  return (
    <div className="min-h-screen bg-background p-8 animate-fade-in">
      <div className="max-w-6xl mx-auto">
        <div className="mb-8">
          <h1 className="text-4xl font-bold bg-gradient-array bg-clip-text text-transparent mb-2">
            Array Visualization
          </h1>
          <p className="text-muted-foreground">
            A linear data structure with contiguous memory allocation
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            <Card className="p-6 bg-card border-ds-array/30 shadow-elegant">
              <h2 className="text-xl font-semibold mb-6 text-ds-array">Array Elements</h2>
              <div className="flex flex-wrap gap-4 min-h-[200px] items-center justify-center">
                {array.length === 0 ? (
                  <p className="text-muted-foreground">Array is empty</p>
                ) : (
                  array.map((value, index) => (
                    <div key={index} className="flex flex-col items-center gap-2 animate-scale-in">
                      <div className="text-xs text-muted-foreground">Index: {index}</div>
                      <div
                        className={`w-20 h-20 rounded-lg flex items-center justify-center text-xl font-bold transition-all duration-300 ${
                          highlightedIndex === index
                            ? "bg-gradient-array scale-110 animate-glow"
                            : "bg-secondary hover:bg-ds-array/20"
                        }`}
                      >
                        {value}
                      </div>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleDelete(index)}
                        className="text-destructive hover:text-destructive"
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  ))
                )}
              </div>
            </Card>

            <Card className="p-6 bg-card border-ds-array/30 shadow-elegant mt-6">
              <h2 className="text-xl font-semibold mb-4 text-ds-array">Code Example</h2>
              <pre className="bg-secondary p-4 rounded-lg overflow-x-auto text-sm">
                <code>{`// Array operations
const arr = [${array.join(", ")}];

// Insert at end: O(1)
arr.push(newValue);

// Delete at index: O(n)
arr.splice(index, 1);

// Search: O(n)
const index = arr.indexOf(value);`}</code>
              </pre>
            </Card>
          </div>

          <div className="space-y-6">
            <Card className="p-6 bg-card border-ds-array/30 shadow-elegant">
              <h3 className="text-lg font-semibold mb-4 text-ds-array flex items-center gap-2">
                <Plus className="w-5 h-5" />
                Insert Element
              </h3>
              <div className="space-y-3">
                <Input
                  type="number"
                  placeholder="Enter value"
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && handleInsert()}
                  className="bg-secondary border-ds-array/30"
                />
                <Button
                  onClick={handleInsert}
                  className="w-full bg-gradient-array hover:opacity-90"
                >
                  Insert
                </Button>
              </div>
            </Card>

            <Card className="p-6 bg-card border-ds-array/30 shadow-elegant">
              <h3 className="text-lg font-semibold mb-4 text-ds-array flex items-center gap-2">
                <Search className="w-5 h-5" />
                Search Element
              </h3>
              <div className="space-y-3">
                <Input
                  type="number"
                  placeholder="Enter value to search"
                  value={searchValue}
                  onChange={(e) => setSearchValue(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && handleSearch()}
                  className="bg-secondary border-ds-array/30"
                />
                <Button
                  onClick={handleSearch}
                  variant="secondary"
                  className="w-full"
                >
                  Search
                </Button>
              </div>
            </Card>

            <Card className="p-6 bg-card border-ds-array/30 shadow-elegant">
              <h3 className="text-lg font-semibold mb-3 text-ds-array">Time Complexity</h3>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Access:</span>
                  <span className="font-mono text-ds-array">O(1)</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Search:</span>
                  <span className="font-mono text-ds-array">O(n)</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Insert:</span>
                  <span className="font-mono text-ds-array">O(1)</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Delete:</span>
                  <span className="font-mono text-ds-array">O(n)</span>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Array;
