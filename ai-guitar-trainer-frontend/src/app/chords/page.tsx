'use client';

import { useState } from 'react';
import { Search, Info, Play } from 'lucide-react';

const CHORDS = [
    { name: 'C Major', type: 'Major', difficulty: 'Easy', diagram: 'C_Major' },
    { name: 'G Major', type: 'Major', difficulty: 'Easy', diagram: 'G_Major' },
    { name: 'D Major', type: 'Major', difficulty: 'Easy', diagram: 'D_Major' },
    { name: 'A Major', type: 'Major', difficulty: 'Easy', diagram: 'A_Major' },
    { name: 'E Major', type: 'Major', difficulty: 'Easy', diagram: 'E_Major' },
    { name: 'A Minor', type: 'Minor', difficulty: 'Easy', diagram: 'A_Minor' },
    { name: 'E Minor', type: 'Minor', difficulty: 'Easy', diagram: 'E_Minor' },
    { name: 'D Minor', type: 'Minor', difficulty: 'Medium', diagram: 'D_Minor' },
    { name: 'F Major', type: 'Barre', difficulty: 'Hard', diagram: 'F_Major' },
    { name: 'B Minor', type: 'Barre', difficulty: 'Hard', diagram: 'B_Minor' },
];

function ChordDiagramIcon({ chord }: { chord: string }) {
    // Simplified version for the library list
    return (
        <div className="w-full aspect-[4/5] bg-slate-800/50 rounded-xl border border-slate-700/50 flex items-center justify-center text-slate-500 font-mono text-xs">
            [Diagram: {chord}]
        </div>
    );
}

export default function ChordLibrary() {
    const [search, setSearch] = useState('');

    const filteredChords = CHORDS.filter(c =>
        c.name.toLowerCase().includes(search.toLowerCase())
    );

    return (
        <div className="max-w-6xl mx-auto animate-in fade-in slide-in-from-bottom-4 duration-700">
            <header className="mb-10">
                <h1 className="text-4xl font-black tracking-tighter text-slate-100 mb-4 uppercase">Chord Library</h1>
                <div className="relative max-w-xl">
                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" size={20} />
                    <input
                        type="text"
                        placeholder="Search for C Major, A Minor..."
                        className="w-full bg-slate-900 border border-slate-800 rounded-2xl py-4 pl-12 pr-6 text-slate-100 focus:outline-none focus:border-amber-500/50 transition-all font-medium"
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                    />
                </div>
            </header>

            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
                {filteredChords.map((chord) => (
                    <div key={chord.name} className="group glass-card p-4 rounded-3xl hover:border-amber-500/30 transition-all cursor-pointer hover:translate-y-[-4px]">
                        <ChordDiagramIcon chord={chord.diagram} />
                        <div className="mt-4 flex justify-between items-start">
                            <div>
                                <h3 className="font-black text-slate-100 uppercase tracking-tight text-sm">{chord.name}</h3>
                                <span className={`text-[10px] font-black uppercase tracking-widest ${chord.difficulty === 'Easy' ? 'text-emerald-500' :
                                        chord.difficulty === 'Medium' ? 'text-amber-500' : 'text-rose-500'
                                    }`}>
                                    {chord.difficulty}
                                </span>
                            </div>
                            <button className="w-8 h-8 rounded-full bg-slate-800 flex items-center justify-center text-slate-400 group-hover:bg-amber-500 group-hover:text-amber-950 transition-all">
                                <Play size={14} fill="currentColor" />
                            </button>
                        </div>
                    </div>
                ))}
            </div>

            {filteredChords.length === 0 && (
                <div className="text-center py-20">
                    <p className="text-slate-500 font-bold uppercase tracking-widest">No chords found matching "{search}"</p>
                </div>
            )}
        </div>
    );
}
