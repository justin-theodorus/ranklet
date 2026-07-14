import { NextRequest, NextResponse } from 'next/server';

// In-memory store for ranking algorithms (replace with DB in production)
let algorithms: Array<{ id: string; name: string; formula: string }> = [];

export async function GET() {
  return NextResponse.json(algorithms);
}

export async function POST(req: NextRequest) {
  const { name, formula } = await req.json();
  if (!name || !formula) {
    return NextResponse.json({ error: 'Name and formula are required.' }, { status: 400 });
  }
  const id = Math.random().toString(36).substr(2, 9);
  const algo = { id, name, formula };
  algorithms.push(algo);
  return NextResponse.json(algo, { status: 201 });
}

export async function PUT(req: NextRequest) {
  const { id, name, formula } = await req.json();
  if (!id || !name || !formula) {
    return NextResponse.json({ error: 'ID, name, and formula are required.' }, { status: 400 });
  }
  const idx = algorithms.findIndex(a => a.id === id);
  if (idx === -1) {
    return NextResponse.json({ error: 'Algorithm not found.' }, { status: 404 });
  }
  algorithms[idx] = { id, name, formula };
  return NextResponse.json(algorithms[idx]);
}

export async function DELETE(req: NextRequest) {
  const { id } = await req.json();
  if (!id) {
    return NextResponse.json({ error: 'ID is required.' }, { status: 400 });
  }
  const idx = algorithms.findIndex(a => a.id === id);
  if (idx === -1) {
    return NextResponse.json({ error: 'Algorithm not found.' }, { status: 404 });
  }
  algorithms.splice(idx, 1);
  return NextResponse.json({ success: true });
}
