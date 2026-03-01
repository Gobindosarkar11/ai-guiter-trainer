'use client';

import { useState } from 'react';
import { Users, GraduationCap, Trophy, Share2, MessageCircle, Flame, Heart, Play } from 'lucide-react';

const PERFORMANCE_POSTS = [
    { id: 1, user: 'Jimi_99', video: '🎸', caption: 'Finally nailed the Voodoo Child riff! 🤘', reactions: { flame: 24, guitar: 12, clap: 18 }, comments: 5 },
    { id: 2, user: 'AcousticCat', video: '🎶', caption: 'Sunday morning blues improvisation.', reactions: { flame: 8, guitar: 5, clap: 22 }, comments: 2 },
];

const GUILDS = [
    { id: 1, name: 'The Blues Breakers', members: 42, goal: 'Master the 12-bar blues', progress: 75, icon: '🎷' },
    { id: 2, name: 'Shred City', members: 89, goal: 'Reach 160 BPM sweeps', progress: 40, icon: '⚡' },
];

export default function CommunityHub() {
    const [activeTab, setActiveTab] = useState('Feed');

    return (
        <div className="max-w-6xl mx-auto space-y-10 animate-in fade-in slide-in-from-bottom-4 duration-700">
            <header className="flex flex-col md:flex-row justify-between items-end gap-6">
                <div>
                    <h1 className="text-4xl font-black tracking-tighter text-slate-100 mb-2 uppercase italic">Community Hub</h1>
                    <p className="text-slate-400 font-medium">Connect, compete, and grow together</p>
                </div>
                <div className="flex bg-slate-900/50 p-1.5 rounded-2xl border border-slate-800">
                    {['Feed', 'Guilds', 'Mentors', 'Tournaments'].map(tab => (
                        <button
                            key={tab}
                            onClick={() => setActiveTab(tab)}
                            className={`px-6 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${activeTab === tab ? 'bg-amber-500 text-amber-950 shadow-lg shadow-amber-500/20' : 'text-slate-400 hover:text-white'
                                }`}
                        >
                            {tab}
                        </button>
                    ))}
                </div>
            </header>

            {activeTab === 'Feed' && (
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Community Feed */}
                    <div className="lg:col-span-2 space-y-8">
                        {PERFORMANCE_POSTS.map(post => (
                            <div key={post.id} className="glass-card rounded-[2.5rem] overflow-hidden border-slate-800 group hover:border-amber-500/20 transition-all">
                                <div className="p-6 flex items-center justify-between border-b border-slate-800/50">
                                    <div className="flex items-center gap-3">
                                        <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-purple-500 to-pink-500 flex items-center justify-center text-white font-bold">
                                            {post.user[0].toUpperCase()}
                                        </div>
                                        <div>
                                            <h4 className="font-black text-slate-100 leading-none">{post.user}</h4>
                                            <p className="text-[10px] text-slate-500 font-bold uppercase mt-1">2 hours ago</p>
                                        </div>
                                    </div>
                                    <button className="text-slate-500 hover:text-white transition-colors"><Share2 size={18} /></button>
                                </div>
                                <div className="aspect-video bg-black flex items-center justify-center text-6xl relative">
                                    {post.video}
                                    <div className="absolute inset-0 bg-slate-950/20 group-hover:bg-slate-950/0 transition-all flex items-center justify-center">
                                        <div className="w-16 h-16 rounded-full bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center group-hover:scale-110 transition-transform">
                                            <Play fill="white" className="ml-1" />
                                        </div>
                                    </div>
                                </div>
                                <div className="p-6">
                                    <p className="text-slate-200 font-medium mb-6 leading-relaxed">"{post.caption}"</p>
                                    <div className="flex items-center justify-between">
                                        <div className="flex gap-2">
                                            <button className="flex items-center gap-2 px-4 py-2 bg-slate-900 hover:bg-slate-800 border border-slate-800 rounded-full transition-all group/btn">
                                                <Flame size={16} className="text-orange-500 group-hover/btn:scale-125 transition-transform" />
                                                <span className="text-[10px] font-black text-slate-300">{post.reactions.flame}</span>
                                            </button>
                                            <button className="flex items-center gap-2 px-4 py-2 bg-slate-900 hover:bg-slate-800 border border-slate-800 rounded-full transition-all group/btn">
                                                <Flame size={16} className="text-amber-500 group-hover/btn:scale-125 transition-transform" />
                                                <span className="text-[10px] font-black text-slate-300">{post.reactions.guitar}</span>
                                            </button>
                                            <button className="flex items-center gap-2 px-4 py-2 bg-slate-900 hover:bg-slate-800 border border-slate-800 rounded-full transition-all group/btn">
                                                <Flame size={16} className="text-emerald-500 group-hover/btn:scale-125 transition-transform" />
                                                <span className="text-[10px] font-black text-slate-300">{post.reactions.clap}</span>
                                            </button>
                                        </div>
                                        <button className="flex items-center gap-2 text-slate-500 hover:text-white transition-colors">
                                            <MessageCircle size={18} />
                                            <span className="text-[10px] font-black uppercase tracking-widest">{post.comments} Comments</span>
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Sidebar: Mentor & Challenges */}
                    <div className="space-y-8">
                        <div className="glass-card p-8 rounded-[2.5rem] bg-gradient-to-br from-emerald-500/10 to-transparent border-emerald-500/20">
                            <div className="flex items-center gap-3 mb-6">
                                <div className="w-12 h-12 rounded-2xl bg-emerald-500/20 flex items-center justify-center text-emerald-500 text-2xl">🎓</div>
                                <div>
                                    <h4 className="font-black text-slate-100 italic uppercase leading-none">Mentor Program</h4>
                                    <p className="text-[10px] font-black text-emerald-500 uppercase mt-1">Earn Teaching XP</p>
                                </div>
                            </div>
                            <div className="p-5 bg-slate-900/60 rounded-3xl border border-slate-800 mb-6">
                                <p className="text-[11px] text-slate-400 font-medium leading-relaxed italic">"Pass down your skills. Each student you mentor through the 'Barre Chord Basics' earns you 500 Legacy XP."</p>
                            </div>
                            <button className="w-full py-4 bg-emerald-500 text-emerald-950 rounded-2xl text-[10px] font-black uppercase tracking-widest shadow-xl shadow-emerald-500/20 hover:scale-[1.02] transition-all">BECOME A MENTOR</button>
                        </div>

                        <div className="glass-card p-8 rounded-[2.5rem] border-purple-500/10 h-96 flex flex-col justify-between">
                            <div>
                                <h4 className="font-black text-slate-100 tracking-tight flex items-center gap-2 mb-6">
                                    <span className="w-1.5 h-6 bg-purple-500 rounded-full" />
                                    TOURNAMENT BRACKET
                                </h4>
                                <div className="space-y-4">
                                    {[1, 2, 3].map(i => (
                                        <div key={i} className="flex items-center gap-3">
                                            <div className="w-10 h-1 border-b border-slate-800 flex-1" />
                                            <div className="px-3 py-1.5 bg-slate-800 rounded-lg text-[10px] font-black text-slate-400 italic">TBD</div>
                                            <div className="w-10 h-1 border-b border-slate-800 flex-1" />
                                        </div>
                                    ))}
                                </div>
                            </div>
                            <div className="text-center">
                                <p className="text-[10px] font-black text-purple-400 uppercase tracking-widest mb-1">MARCH MADNESS OPEN</p>
                                <button className="w-full py-3 bg-slate-800 hover:bg-slate-700 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all">VIEW BRACKET</button>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {activeTab === 'Guilds' && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {GUILDS.map(guild => (
                        <div key={guild.id} className="glass-card p-10 rounded-[3rem] border-amber-500/10 group hover:border-amber-500/30 transition-all flex flex-col justify-between h-[400px]">
                            <div className="flex justify-between items-start">
                                <div className="w-20 h-20 rounded-[2.5rem] bg-slate-800 flex items-center justify-center text-5xl shadow-inner border border-slate-700/50 group-hover:scale-110 transition-transform">
                                    {guild.icon}
                                </div>
                                <div className="text-right">
                                    <p className="text-[10px] font-black text-amber-500 uppercase tracking-widest leading-none mb-1">GUILD GOAL</p>
                                    <p className="font-black text-slate-100 text-lg uppercase italic">{guild.goal}</p>
                                </div>
                            </div>
                            <div>
                                <h3 className="text-3xl font-black text-white tracking-tighter uppercase mb-2">{guild.name}</h3>
                                <div className="flex items-center gap-2 text-slate-500 mb-8">
                                    <Users size={16} />
                                    <span className="text-xs font-bold uppercase">{guild.members} ACTIVE GUILDMATES</span>
                                </div>
                                <div className="w-full h-2 bg-slate-800 rounded-full overflow-hidden">
                                    <div className="h-full bg-gradient-to-r from-amber-500 to-orange-500 rounded-full" style={{ width: `${guild.progress}%` }} />
                                </div>
                                <div className="flex justify-between mt-3">
                                    <span className="text-[10px] font-black text-slate-500 uppercase">PROGRESS</span>
                                    <span className="text-[10px] font-black text-amber-500 uppercase">{guild.progress}% COMPLETE</span>
                                </div>
                            </div>
                            <button className="w-full py-4 bg-slate-100 text-slate-950 rounded-2xl text-[10px] font-black uppercase tracking-widest group-hover:bg-amber-500 group-hover:text-amber-950 transition-all">JOIN GUILD</button>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}
