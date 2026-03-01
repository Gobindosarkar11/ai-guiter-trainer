'use client';

import { useState } from 'react';
import { Award, ChevronRight, BookOpen, Star, Zap, Music, Printer } from 'lucide-react';

const TIERS = [
    {
        level: 'Beginner',
        status: 'In Progress',
        milestones: [
            { name: 'Master Open Chords (C, G, D, Em)', done: true },
            { name: 'Rhythm Accuracy > 80%', done: false },
            { name: 'Complete 3 Song Arrangements', done: true }
        ],
        bonus: 'Unlock Basic Jam Tracks'
    },
    {
        level: 'Intermediate',
        status: 'Locked',
        milestones: [
            { name: 'Barre Chord Fluency', done: false },
            { name: 'Scales Mastery (Pentatonic)', done: false },
            { name: 'Improvisation Basics', done: false }
        ],
        bonus: 'Unlock Advanced Soloing'
    },
    {
        level: 'Advanced',
        status: 'Locked',
        milestones: [
            { name: 'Jazz Harmony & Extended Chords', done: false },
            { name: 'Speed Picking > 160 BPM', done: false },
            { name: 'Music Theory Diploma', done: false }
        ],
        bonus: 'Pro Certification Seal'
    }
];

interface Path {
    id: string;
    name: string;
    icon: string;
    color: string;
    description: string;
}

const PATHS: Path[] = [
    { id: 'blues', name: 'Blues Specialization', icon: '🎷', color: 'amber', description: 'Pentatonic scales, 12-bar blues, and crying bends.' },
    { id: 'rock', name: 'Rock Specialization', icon: '⚡', color: 'rose', description: 'Power chords, tapping techniques, and heavy riffs.' },
    { id: 'jazz', name: 'Jazz Specialization', icon: '🎹', color: 'emerald', description: 'Extended chords, swing feel, and modal soloing.' },
    { id: 'classical', name: 'Classical Specialization', icon: '🎻', color: 'blue', description: 'Fingerstyle technique, notation, and complex arrangements.' },
];

export default function Certification() {
    const [selectedPath, setSelectedPath] = useState<Path | null>(null);

    const handlePrint = () => {
        window.print();
    };

    return (
        <div className="max-w-6xl mx-auto space-y-12 animate-in fade-in slide-in-from-bottom-4 duration-700 pb-20">
            <header className="flex flex-col md:flex-row justify-between items-end gap-6">
                <div>
                    <h1 className="text-4xl font-black tracking-tighter text-slate-100 mb-2 uppercase italic">Skill Certification</h1>
                    <p className="text-slate-400 font-medium">Verify your mastery and unlock professional tiers</p>
                </div>
                <button
                    onClick={handlePrint}
                    className="flex items-center gap-2 bg-slate-100 text-slate-950 px-6 py-3 rounded-2xl font-black uppercase text-[10px] tracking-widest hover:bg-amber-500 hover:text-amber-950 transition-all shadow-xl shadow-white/5"
                >
                    <Printer size={18} />
                    Print Certificates
                </button>
            </header>

            {/* Certification Tiers */}
            <section className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {TIERS.map((tier, idx) => (
                    <div key={idx} className={`glass-card p-10 rounded-[3rem] border-2 flex flex-col justify-between ${tier.status === 'In Progress' ? 'border-amber-500/30 bg-amber-500/5' : 'border-slate-800'}`}>
                        <div>
                            <div className="flex justify-between items-start mb-8">
                                <div className={`w-14 h-14 rounded-2xl flex items-center justify-center text-3xl ${tier.status === 'In Progress' ? 'bg-amber-500/20 text-amber-500' : 'bg-slate-800 text-slate-600'}`}>
                                    <Award size={32} />
                                </div>
                                <span className={`text-[10px] font-black px-3 py-1 rounded-full uppercase tracking-widest ${tier.status === 'In Progress' ? 'bg-amber-500 text-amber-950' : 'bg-slate-800 text-slate-500'}`}>
                                    {tier.status}
                                </span>
                            </div>
                            <h3 className="text-3xl font-black text-white tracking-tighter uppercase mb-2">{tier.level}</h3>
                            <p className="text-[10px] font-black text-slate-500 uppercase tracking-[0.2em] mb-8">MILESTONES TO {idx === 2 ? 'PRO' : TIERS[idx + 1]?.level.toUpperCase()}</p>

                            <div className="space-y-4 mb-10">
                                {tier.milestones.map((m, mIdx) => (
                                    <div key={mIdx} className="flex items-center gap-3">
                                        <div className={`w-5 h-5 rounded-md border flex items-center justify-center ${m.done ? 'bg-emerald-500 border-emerald-500 text-emerald-950 transition-all duration-500 shadow-lg shadow-emerald-500/20' : 'border-slate-700 bg-slate-900/40'}`}>
                                            {m.done && <ChevronRight size={14} className="stroke-[4px]" />}
                                        </div>
                                        <span className={`text-xs font-bold ${m.done ? 'text-slate-100' : 'text-slate-500'}`}>{m.name}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                        <div className="p-4 bg-slate-900/60 rounded-2xl border border-slate-800 text-center">
                            <p className="text-[10px] font-black text-rose-500 uppercase tracking-widest mb-1">BOUNTY</p>
                            <p className="text-xs font-bold text-slate-300 italic">"{tier.bonus}"</p>
                        </div>
                    </div>
                ))}
            </section>

            {/* Genre Specialization Paths */}
            <section>
                <div className="flex items-center gap-2 mb-8">
                    <div className="w-2 h-8 bg-blue-500 rounded-full" />
                    <h2 className="text-2xl font-black tracking-tighter text-slate-100 uppercase italic">Genre Specialization</h2>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {PATHS.map(path => (
                        <div
                            key={path.id}
                            onClick={() => setSelectedPath(path)}
                            className={`glass-card p-8 rounded-[2.5rem] border group hover:border-${path.color}-500/50 transition-all cursor-pointer flex flex-col justify-between ${selectedPath?.id === path.id ? `border-${path.color}-500/50 bg-${path.color}-500/5` : 'border-slate-800'}`}
                        >
                            <div>
                                <div className={`w-12 h-12 rounded-2xl flex items-center justify-center text-3xl mb-6 bg-slate-800 group-hover:scale-110 transition-transform shadow-inner`}>
                                    {path.icon}
                                </div>
                                <h4 className="text-lg font-black text-white leading-tight mb-2 uppercase tracking-tight">{path.name}</h4>
                                <p className="text-[11px] text-slate-400 font-medium leading-relaxed mb-6">{path.description}</p>
                            </div>
                            <button className={`w-full py-3 rounded-xl text-[10px] font-black uppercase tracking-widest bg-slate-800 hover:bg-${path.color}-500 hover:text-${path.color}-950 transition-all`}>
                                {selectedPath?.id === path.id ? 'PATH ACTIVE' : 'CHOOSE PATH'}
                            </button>
                        </div>
                    ))}
                </div>
            </section>

            {/* Real Song Progression (Simplified Preview) */}
            <section className="glass-card p-10 rounded-[3rem] border-emerald-500/10">
                <div className="flex flex-col md:flex-row gap-10 items-center">
                    <div className="flex-1">
                        <h2 className="text-3xl font-black tracking-tighter text-slate-100 uppercase italic mb-4">Song Progression</h2>
                        <p className="text-slate-400 font-medium leading-relaxed mb-8 max-w-lg">Master real songs through our adaptive arrangement engine. Start with easy 2-chord versions and evolve into full pro recordings.</p>

                        <div className="flex items-center gap-6">
                            <div className="text-center">
                                <div className="w-16 h-16 rounded-[2rem] bg-slate-800 flex items-center justify-center border border-slate-700 mb-2">
                                    <span className="text-xs font-black text-emerald-500 uppercase">LVL 1</span>
                                </div>
                                <p className="text-[10px] font-black text-slate-500 uppercase">Simple</p>
                            </div>
                            <div className="w-8 h-0.5 bg-slate-800" />
                            <div className="text-center">
                                <div className="w-16 h-16 rounded-[2rem] bg-slate-800 flex items-center justify-center border border-slate-700 mb-2">
                                    <span className="text-xs font-black text-amber-500 uppercase">LVL 2</span>
                                </div>
                                <p className="text-[10px] font-black text-slate-500 uppercase">Mid</p>
                            </div>
                            <div className="w-8 h-0.5 bg-slate-800 animate-pulse" />
                            <div className="text-center opacity-40">
                                <div className="w-16 h-16 rounded-[2rem] bg-slate-800 flex items-center justify-center border border-slate-700 mb-2">
                                    <span className="text-xs font-black text-slate-500 uppercase">PRO</span>
                                </div>
                                <p className="text-[10px] font-black text-slate-500 uppercase">Locked</p>
                            </div>
                        </div>
                    </div>

                    <div className="w-full md:w-80 bg-slate-900/60 p-8 rounded-[2.5rem] border border-slate-800 text-center relative overflow-hidden">
                        <div className="absolute top-0 left-0 w-full h-1 bg-emerald-500" />
                        <div className="w-20 h-20 bg-emerald-500/10 rounded-full flex items-center justify-center text-4xl mx-auto mb-6">🏆</div>
                        <h4 className="text-sm font-black text-white uppercase tracking-widest mb-1 italic">Certificate Unlocked</h4>
                        <p className="text-[11px] text-slate-400 font-bold mb-6">"THE BEATLES STARTER"</p>
                        <button className="w-full py-4 bg-slate-100 text-slate-950 rounded-2xl text-[10px] font-black uppercase tracking-widest shadow-xl shadow-white/5 hover:bg-emerald-500 hover:text-emerald-950 transition-all uppercase">DOWNLOAD PDF</button>
                    </div>
                </div>
            </section>
        </div>
    );
}
