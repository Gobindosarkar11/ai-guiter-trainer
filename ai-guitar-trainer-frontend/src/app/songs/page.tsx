'use client';

import { useState } from 'react';
import { Search, PlayCircle, Music } from 'lucide-react';

interface Song {
    id: number;
    title: string;
    artist: string;
    difficulty: string;
    chords: string[];
}

const SONGS: Song[] = [
    { id: 1, title: "Knockin' on Heaven's Door", artist: "Bob Dylan", difficulty: "Easy", chords: ["G", "D", "Am", "G", "D", "C"] },
    { id: 2, title: "Let It Be", artist: "The Beatles", difficulty: "Easy", chords: ["C", "G", "Am", "F"] },
    { id: 3, title: "Wonderwall", artist: "Oasis", difficulty: "Medium", chords: ["Em7", "G", "Dsus4", "A7sus4"] },
    { id: 4, title: "Hotel California", artist: "Eagles", difficulty: "Hard", chords: ["Bm", "F#7", "A", "E", "G", "D", "Em", "F#7"] },
    { id: 5, title: "Sweet Home Alabama", artist: "Lynyrd Skynyrd", difficulty: "Medium", chords: ["D", "C", "G"] },
    { id: 6, title: "Imagine", artist: "John Lennon", difficulty: "Medium", chords: ["C", "Cmaj7", "F", "Am", "Dm", "G"] },
];

export default function SongDatabase() {
    const [search, setSearch] = useState('');
    const [progressionMode, setProgressionMode] = useState<'Simplified' | 'Full'>('Simplified');

    const filteredSongs = SONGS.filter(s =>
        s.title.toLowerCase().includes(search.toLowerCase()) ||
        s.artist.toLowerCase().includes(search.toLowerCase())
    );

    return (
        <div className="max-w-6xl mx-auto pb-20 animate-in fade-in slide-in-from-bottom-4 duration-700">
            <header className="mb-10 flex flex-col md:flex-row justify-between items-start md:items-end gap-6 text-slate-100">
                <div>
                    <div className="flex items-center gap-3 mb-2">
                        <span className="text-[10px] font-black text-amber-500 bg-amber-500/10 px-3 py-1 rounded-full uppercase tracking-widest leading-none">REAL SONG PROGRESSION</span>
                        <div className="w-1.5 h-1.5 bg-slate-700 rounded-full" />
                        <span className="text-[10px] font-black text-emerald-500 uppercase tracking-widest leading-none">ADAPTIVE MODE</span>
                    </div>
                    <h1 className="text-4xl font-black tracking-tighter uppercase italic">Song Library</h1>
                </div>
                <div className="flex flex-col md:flex-row items-center gap-6 w-full md:w-auto">
                    <div className="flex bg-slate-900/50 p-1.5 rounded-2xl border border-slate-800 self-stretch md:self-auto">
                        {['Simplified', 'Full'].map(mode => (
                            <button
                                key={mode}
                                onClick={() => setProgressionMode(mode as any)}
                                className={`px-6 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${progressionMode === mode ? 'bg-amber-500 text-amber-950 shadow-lg shadow-amber-500/20' : 'text-slate-400 hover:text-white'
                                    }`}
                            >
                                {mode}
                            </button>
                        ))}
                    </div>
                    <div className="relative w-full md:w-80">
                        <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" size={18} />
                        <input
                            type="text"
                            placeholder="Search songs or artists"
                            className="w-full bg-slate-900 border border-slate-800 rounded-2xl py-3 pl-12 pr-6 text-slate-100 focus:outline-none focus:border-amber-500/50 transition-all text-sm"
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                        />
                    </div>
                </div>
            </header>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {filteredSongs.map((song) => (
                    <div key={song.title} className="glass-card p-8 rounded-[2.5rem] flex flex-col justify-between group hover:bg-slate-800/20 transition-all border-slate-800/80 hover:border-amber-500/20">
                        <div className="flex justify-between items-start mb-10">
                            <div className="flex gap-6 items-center">
                                <div className="w-20 h-20 rounded-[2rem] bg-slate-800 flex items-center justify-center text-4xl group-hover:scale-110 transition-transform shadow-inner border border-slate-700/50">
                                    🎸
                                </div>
                                <div>
                                    <h3 className="text-2xl font-black text-slate-100 leading-tight mb-1 italic uppercase tracking-tighter">{song.title}</h3>
                                    <p className="text-xs text-slate-500 font-black mb-3 uppercase tracking-widest">{song.artist}</p>
                                    <div className="flex items-center gap-2">
                                        <span className={`text-[10px] font-black px-3 py-1 rounded-full uppercase tracking-widest ${song.difficulty === 'Easy' ? 'bg-emerald-500/10 text-emerald-500' :
                                            song.difficulty === 'Medium' ? 'bg-amber-500/10 text-amber-500' :
                                                'bg-rose-500/10 text-rose-500'
                                            }`}>
                                            {song.difficulty}
                                        </span>
                                        <div className="w-1 h-1 bg-slate-700 rounded-full" />
                                        <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{progressionMode === 'Simplified' ? '2-Chord Flow' : 'Full Arrangement'}</span>
                                    </div>
                                </div>
                            </div>
                            <div className="text-right">
                                <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-1 leading-none">MASTERY</p>
                                <p className="text-xl font-black text-white italic">{(Math.random() * 100).toFixed(0)}%</p>
                            </div>
                        </div>

                        <div className="flex items-center justify-between mt-auto">
                            <div className="flex gap-2">
                                {(progressionMode === 'Simplified' ? song.chords.slice(0, 2) : song.chords).slice(0, 5).map((chord, i) => (
                                    <div key={i} className={`w-10 h-10 rounded-xl bg-slate-900 flex flex-col items-center justify-center border border-slate-800 shadow-xl group-hover:border-slate-700 transition-all ${chord.length > 2 ? 'px-1' : ''}`}>
                                        <span className="text-[10px] font-black text-amber-500 uppercase italic leading-none">{chord}</span>
                                    </div>
                                ))}
                                {song.chords.length > 5 && <span className="text-[10px] text-slate-600 font-bold self-center ml-2">+{song.chords.length - 5} MORE</span>}
                            </div>

                            <div className="flex gap-3">
                                <button className="flex items-center gap-2 px-6 py-3 bg-slate-800 text-slate-100 font-black text-[10px] uppercase tracking-widest rounded-2xl hover:bg-slate-700 transition-all border border-slate-700">
                                    DEMO
                                </button>
                                <button className="flex items-center gap-2 px-8 py-3 bg-amber-500 text-amber-950 font-black text-[10px] uppercase tracking-widest rounded-2xl hover:scale-105 active:scale-95 transition-all shadow-xl shadow-amber-500/20">
                                    <PlayCircle size={14} /> PRACTICE
                                </button>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            <div className="mt-16 glass-card p-10 rounded-[3rem] border-blue-500/10 bg-blue-500/5 text-center relative overflow-hidden group">
                <div className="absolute inset-0 bg-blue-500/5 blur-3xl rounded-full scale-150 -z-10 group-hover:scale-110 transition-transform duration-1000" />
                <div className="w-16 h-16 bg-blue-500/10 rounded-full flex items-center justify-center text-4xl mx-auto mb-6">📂</div>
                <h3 className="text-3xl font-black text-white tracking-tighter uppercase italic mb-2">Build Your Repertoire</h3>
                <p className="text-slate-400 font-medium leading-relaxed max-w-xl mx-auto mb-8">Unlocked songs from the progress tracker appear here. Master the simplified versions to unlock the full professional arrangements.</p>
                <div className="flex justify-center gap-10">
                    <div className="text-center">
                        <p className="text-2xl font-black text-white italic">42</p>
                        <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest">SIMPLIFIED SONGS</p>
                    </div>
                    <div className="w-px h-10 bg-slate-800" />
                    <div className="text-center">
                        <p className="text-2xl font-black text-white italic">12</p>
                        <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest">FULL ARRANGEMENTS</p>
                    </div>
                </div>
            </div>
        </div>
    );
}

