import React, { useEffect, useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

// Ranking algorithm editor with backend API integration
export default function RankingEditor() {
  const [algorithms, setAlgorithms] = useState<Array<{ id: string; name: string; formula: string }>>([]);
  const [newName, setNewName] = useState("");
  const [newFormula, setNewFormula] = useState("");
  const [loading, setLoading] = useState(false);

  // Fetch algorithms from backend
  useEffect(() => {
    fetch("/api/ranking")
      .then(res => res.json())
      .then(setAlgorithms);
  }, []);

  const addAlgorithm = async () => {
    if (!newName.trim() || !newFormula.trim()) return;
    setLoading(true);
    const res = await fetch("/api/ranking", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name: newName, formula: newFormula }),
    });
    if (res.ok) {
      const algo = await res.json();
      setAlgorithms(prev => [...prev, algo]);
      setNewName("");
      setNewFormula("");
    }
    setLoading(false);
  };

  const removeAlgorithm = async (id: string) => {
    setLoading(true);
    const res = await fetch("/api/ranking", {
      method: "DELETE",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id }),
    });
    if (res.ok) {
      setAlgorithms(prev => prev.filter(a => a.id !== id));
    }
    setLoading(false);
  };

  return (
    <div className="max-w-xl mx-auto py-8">
      <h1 className="text-2xl font-bold mb-4">Ranking Algorithm Editor</h1>
      <Card className="mb-6 p-4">
        <h2 className="font-semibold mb-2">Add New Algorithm</h2>
        <input
          className="border rounded px-2 py-1 mr-2"
          placeholder="Algorithm Name"
          value={newName}
          onChange={e => setNewName(e.target.value)}
          disabled={loading}
        />
        <input
          className="border rounded px-2 py-1 mr-2"
          placeholder="Formula (e.g. score = likes - dislikes)"
          value={newFormula}
          onChange={e => setNewFormula(e.target.value)}
          disabled={loading}
        />
        <Button onClick={addAlgorithm} className="mt-2" disabled={loading}>Add</Button>
      </Card>
      <Card className="p-4">
        <h2 className="font-semibold mb-2">Your Algorithms</h2>
        {algorithms.length === 0 && <div>No algorithms defined.</div>}
        <ul>
          {algorithms.map((alg) => (
            <li key={alg.id} className="mb-2 flex items-center justify-between">
              <div>
                <span className="font-medium">{alg.name}:</span> <span className="font-mono">{alg.formula}</span>
              </div>
              <Button variant="destructive" size="sm" onClick={() => removeAlgorithm(alg.id)} disabled={loading}>
                Remove
              </Button>
            </li>
          ))}
        </ul>
      </Card>
    </div>
  );
}
