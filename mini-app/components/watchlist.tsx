"use client";

import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";

export default function Watchlist() {
  const [token, setToken] = useState("");
  const [priority, setPriority] = useState("");
  const [list, setList] = useState<Array<{ token: string; priority: string }>>([]);
  const [error, setError] = useState("");

  const priorityValue = (p: string) => {
    const num = Number(p);
    if (!isNaN(num)) return num;
    const map: Record<string, number> = { High: 1, Medium: 2, Low: 3 };
    return map[p] ?? 4;
  };

  const addItem = () => {
    if (!token.trim() || !priority.trim()) {
      setError("Please enter both the token name and priority.");
      return;
    }
    setError("");
    const newItem = { token: token.trim(), priority: priority.trim() };
    setList((prev) => {
      const updated = [...prev, newItem];
      updated.sort((a, b) => priorityValue(a.priority) - priorityValue(b.priority));
      return updated;
    });
    setToken("");
    setPriority("");
  };

  const deleteItem = (index: number) => {
    setList((prev) => prev.filter((_, i) => i !== index));
  };

  const clearAll = () => {
    setList([]);
  };

  return (
    <section className="w-full max-w-md space-y-4">
      <div className="grid gap-2">
        <Label htmlFor="token">Token Name</Label>
        <Input
          id="token"
          value={token}
          onChange={(e) => setToken(e.target.value)}
          placeholder="e.g., BTC"
        />
        <Label htmlFor="priority">Priority Level</Label>
        <Input
          id="priority"
          value={priority}
          onChange={(e) => setPriority(e.target.value)}
          placeholder="High, Medium, Low or 1-5"
        />
        {error && <p className="text-destructive">{error}</p>}
        <Button onClick={addItem} className="w-full">
          Add to Watchlist
        </Button>
      </div>
      <div className="flex justify-between items-center">
        <h2 className="text-lg font-semibold">Your Sorted Watchlist</h2>
        <Button variant="outline" size="sm" onClick={clearAll} disabled={list.length === 0}>
          Clear All
        </Button>
      </div>
      <ul className="space-y-2">
        {list.map((item, idx) => (
          <li key={idx} className="flex justify-between items-center p-2 border rounded">
            <span>{item.token} - {item.priority}</span>
            <Button variant="outline" size="sm" onClick={() => deleteItem(idx)}>
              Delete
            </Button>
          </li>
        ))}
      </ul>
    </section>
  );
}
