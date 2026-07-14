import React, { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

// Simple ranking algorithm editor: users can add, edit, and remove rules
export default function RankingEditor() {
  const [algorithms, setAlgorithms] = useState([
    { name: "Default Ranking", formula: "score = likes - dislikes" },
  ]);
  const [newName, setNewName] = useState("");
  const [newFormula, setNewFormula] = useState("");

  const addAlgorithm = () => {
    if (!newName.trim() || !newFormula.trim()) return;
    setAlgorithms([
      ...algorithms,
      { name: newName, formula: newFormula },
    ]);
    setNewName("");
    setNewFormula("");
  };

  const removeAlgorithm = (idx: number) => {
    setAlgorithms(algorithms.filter((_, i) => i !== idx));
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
        />
        <input
          className="border rounded px-2 py-1 mr-2"
          placeholder="Formula (e.g. score = likes - dislikes)"
          value={newFormula}
          onChange={e => setNewFormula(e.target.value)}
        />
        <Button onClick={addAlgorithm} className="mt-2">Add</Button>
      </Card>
      <Card className="p-4">
        <h2 className="font-semibold mb-2">Your Algorithms</h2>
        {algorithms.length === 0 && <div>No algorithms defined.</div>}
        <ul>
          {algorithms.map((alg, idx) => (
            <li key={idx} className="mb-2 flex items-center justify-between">
              <div>
                <span className="font-medium">{alg.name}:</span> <span className="font-mono">{alg.formula}</span>
              </div>
              <Button variant="destructive" size="sm" onClick={() => removeAlgorithm(idx)}>
                Remove
              </Button>
            </li>
          ))}
        </ul>
      </Card>
    </div>
  );
}
