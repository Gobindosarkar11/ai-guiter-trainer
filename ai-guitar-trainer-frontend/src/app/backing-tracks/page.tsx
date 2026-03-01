'use client';

import { useState, useRef } from 'react';
import { Play, Pause, SkipForward, SkipBack, Heart, Search, Sliders, Volume2 } from 'lucide-react';

interface Track {
    id: number;
    title: string;
    genre: string;
    bpm: number;
    key: string;
    duration: string;
}

const TRACKS: Track[] = [
    { id: 1, title: 'Midnight Blues', genre: 'Blues', bpm: 85, key: 'Am', duration: '3:45' },
    { id: 2, title: 'Summer Rock Jam', genre: 'Rock', bpm: 120, key: 'G', duration: '4:12' },
    { id: 3, title: 'Coffee Shop Bossa', genre: 'Jazz', bpm: 110, key: 'Cmaj7', duration: '5:00' },
    { id: 4, title: 'Neon Pop Drive', genre: 'Pop', bpm: 128, key: 'D', duration: '3:20' },
    { id: 5, title: 'Gritty Desert Rock', genre: 'Rock', bpm: 95, key: 'Em', duration: '4:30' },
    { id: 6, title: 'Slow Blues Soul', genre: 'Blues', bpm: 60, key: 'E', duration: '6:15' },
    { id: 7, title: 'Walking Bass Jazz', genre: 'Jazz', bpm: 140, key: 'Bb', duration: '4:45' },
    { id: 8, title: 'Acoustic Sunset', genre: 'Pop', bpm: 90, key: 'A', duration: '3:50' },
];

export default function BackingTracks() {
    const [currentTrack, setCurrentTrack] = useState<Track | null>(null);
    const [isPlaying, setIsPlaying] = useState(false);
    const [speed, setSpeed] = useState(1);
    const [search, setSearch] = useState('');
    const [genreFilter, setGenreFilter] = useState('All');
    const [favorites, setFavorites] = useState<Set<number>>(new Set());

    const filteredTracks = TRACKS.filter(t =>
        (genreFilter === 'All' || t.genre === genreFilter) &&
        (t.title.toLowerCase().includes(search.toLowerCase()))
    );

    const toggleFavorite = (id: number) => {
        const newFavs = new Set(favorites);
        if (newFavs.has(id)) newFavs.delete(id);
        else newFavs.add(id);
        setFavorites(newFavs);
    };

    return (
        <div className="max-w-6xl mx-auto space-y-10 animate-in fade-in slide-in-from-bottom-4 duration-700">
            <header className="flex flex-col md:flex-row justify-between items-end gap-6">
                <div>
                    <h1 className="text-4xl font-black tracking-tighter text-slate-100 mb-2 uppercase italic">Backing Tracks</h1>
                    <p className="text-slate-400 font-medium">Jam with professional rhythm sections</p>
                </div>
                <div className="flex gap-4 w-full md:w-auto">
                    <div className="relative flex-1 md:w-64">
                        <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" size={18} />
                        <input
                            type="text"
                            placeholder="Search tracks..."
                            className="w-full bg-slate-900 border border-slate-800 rounded-2xl py-3 pl-12 pr-6 text-slate-100 focus:outline-none focus:border-amber-500/50 transition-all text-sm"
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                        />
                    </div>
                </div>
            </header>

            {/* Genre Filter */}
            <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-hide">
                {['All', 'Rock', 'Blues', 'Jazz', 'Pop'].map(g => (
                    <button
                        key={g}
                        onClick={() => setGenreFilter(g)}
                        className={`px-6 py-2 rounded-full text-[10px] font-black uppercase tracking-widest transition-all border ${genreFilter === g
                            ? 'bg-amber-500 text-amber-950 border-amber-500 shadow-lg shadow-amber-500/20'
                            : 'bg-slate-900 text-slate-400 border-slate-800 hover:border-slate-700'
                            }`}
                    >
                        {g}
                    </button>
                ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Track List */}
                <div className="lg:col-span-2 space-y-4 h-[600px] overflow-y-auto pr-2 scrollbar-thin scrollbar-thumb-slate-800">
                    {filteredTracks.map(track => (
                        <div
                            key={track.id}
                            onClick={() => setCurrentTrack(track)}
                            className={`glass-card p-4 rounded-3xl flex items-center gap-4 group cursor-pointer transition-all border-emerald-500/0 ${currentTrack?.id === track.id ? 'border-emerald-500/30 bg-emerald-500/5' : 'hover:border-slate-700'
                                }`}
                        >
                            <div className="w-12 h-12 rounded-2xl bg-slate-800 flex items-center justify-center text-xl group-hover:scale-110 transition-transform">
                                {track.genre === 'Rock' ? '🎸' : track.genre === 'Blues' ? '🎷' : track.genre === 'Jazz' ? '🎹' : '🎤'}
                            </div>
                            <div className="flex-1">
                                <h3 className="font-black text-slate-100 leading-none mb-1">{track.title}</h3>
                                <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest">{track.genre} • {track.key} • {track.bpm} BPM</p>
                            </div>
                            <div className="text-right">
                                <p className="text-xs font-mono text-slate-400">{track.duration}</p>
                                <button
                                    onClick={(e) => { e.stopPropagation(); toggleFavorite(track.id); }}
                                    className={`mt-1 transition-colors ${favorites.has(track.id) ? 'text-rose-500' : 'text-slate-600 hover:text-rose-400'}`}
                                >
                                    <Heart size={16} fill={favorites.has(track.id) ? "currentColor" : "none"} />
                                </button>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Player Controls */}
                <div className="sticky top-0">
                    <div className="glass-card p-8 rounded-[3rem] border-amber-500/20 bg-gradient-to-br from-slate-900/80 to-slate-950/80 backdrop-blur-2xl shadow-2xl relative overflow-hidden">
                        {/* Decorative radial blur */}
                        <div className="absolute -top-20 -right-20 w-40 h-40 bg-amber-500/10 blur-[80px] rounded-full" />

                        <div className="text-center mb-8">
                            <div className="w-40 h-40 bg-slate-800 rounded-[2.5rem] mx-auto mb-6 flex items-center justify-center text-6xl shadow-inner border border-slate-700/50">
                                {currentTrack ? (currentTrack.genre === 'Rock' ? '🎸' : '🎼') : '💿'}
                            </div>
                            <h2 className="text-2xl font-black text-white tracking-tight uppercase leading-none">
                                {currentTrack?.title || 'SELECT A TRACK'}
                            </h2>
                            <p className="text-[10px] font-black text-amber-500 uppercase tracking-widest mt-2">
                                {currentTrack ? `${currentTrack.genre} Routine` : 'Pro Rhythm Section'}
                            </p>
                        </div>

                        {/* Progress Bar */}
                        <div className="mb-8">
                            <div className="w-full h-1.5 bg-slate-800 rounded-full overflow-hidden">
                                <div className="h-full bg-amber-500 w-[35%] rounded-full shadow-[0_0_10px_#f59e0b44]" />
                            </div>
                            <div className="flex justify-between mt-2 text-[9px] font-black text-slate-500 uppercase">
                                <span>1:20</span>
                                <span>{currentTrack?.duration || '0:00'}</span>
                            </div>
                        </div>

                        {/* Main Controls */}
                        <div className="flex items-center justify-center gap-8 mb-8">
                            <button className="text-slate-500 hover:text-white transition-colors"><SkipBack size={24} /></button>
                            <button
                                onClick={() => setIsPlaying(!isPlaying)}
                                className="w-20 h-20 bg-white text-slate-950 rounded-full flex items-center justify-center shadow-xl shadow-white/10 hover:scale-105 transition-all"
                            >
                                {isPlaying ? <Pause size={32} fill="currentColor" /> : <Play size={32} className="ml-1" fill="currentColor" />}
                            </button>
                            <button className="text-slate-500 hover:text-white transition-colors"><SkipForward size={24} /></button>
                        </div>

                        {/* Speed Controls */}
                        <div className="bg-slate-900/60 p-5 rounded-3xl border border-slate-800/50">
                            <div className="flex justify-between items-center mb-4">
                                <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Playback Speed</span>
                                <span className="text-[10px] font-black text-amber-500 bg-amber-500/10 px-2 py-0.5 rounded-full">{speed}x</span>
                            </div>
                            <div className="flex gap-2">
                                {[0.5, 0.75, 1, 1.25].map(s => (
                                    <button
                                        key={s}
                                        onClick={() => setSpeed(s)}
                                        className={`flex-1 py-1.5 rounded-lg text-[10px] font-black transition-all border ${speed === s ? 'bg-slate-100 text-slate-950 border-white' : 'bg-slate-800 text-slate-400 border-slate-700 hover:border-slate-600'
                                            }`}
                                    >
                                        {s}x
                                    </button>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
