'use client';

import { useState, useRef, useEffect } from 'react';
import Link from 'next/link';
import { Activity, Music, Play, Square, Settings as SettingsIcon, ChevronLeft } from 'lucide-react';
import { createClient } from '@/utils/supabase/client';

// Simple SVG Chord Diagram Component
function ChordDiagram({ chord }: { chord: string }) {
    const diagrams: Record<string, { fingers: [number, number, string][] }> = {
        'C_Major': { fingers: [[1, 2, '1'], [2, 4, '2'], [3, 5, '3']] },
        'G_Major': { fingers: [[2, 5, '1'], [3, 6, '2'], [3, 1, '3']] },
        'D_Major': { fingers: [[2, 3, '1'], [2, 1, '2'], [3, 2, '3']] },
        'A_Major': { fingers: [[2, 4, '1'], [2, 3, '2'], [2, 2, '3']] },
        'E_Major': { fingers: [[1, 3, '1'], [2, 5, '2'], [2, 4, '3']] },
        'A_Minor': { fingers: [[1, 2, '1'], [2, 4, '2'], [2, 3, '3']] },
        'E_Minor': { fingers: [[2, 5, '1'], [2, 4, '2']] },
        'D_Minor': { fingers: [[1, 1, '1'], [2, 3, '2'], [3, 2, '3']] },
    };

    const diagram = diagrams[chord] || diagrams['C_Major'];

    return (
        <svg width="180" height="220" viewBox="0 0 160 200" className="mx-auto transform rotate-[-2deg]">
            {/* Nut */}
            <line x1="20" y1="20" x2="140" y2="20" stroke="white" strokeWidth="6" strokeLinecap="round" />
            {/* Strings */}
            {[20, 44, 68, 92, 116, 140].map((x, i) => (
                <line key={i} x1={x} y1="20" x2={x} y2="180" stroke="rgba(255,255,255,0.2)" strokeWidth="1.5" />
            ))}
            {/* Frets */}
            {[20, 60, 100, 140, 180].map((y, i) => (
                <line key={i} x1="20" y1={y} x2="140" y2={y} stroke="rgba(255,255,255,0.3)" strokeWidth="1" />
            ))}
            {/* Finger Positions */}
            {diagram.fingers.map(([fret, string, label], i) => (
                <g key={i} className="animate-in fade-in zoom-in duration-300" style={{ animationDelay: `${i * 100}ms` }}>
                    <circle cx={20 + (string - 1) * 24} cy={20 + (fret - 1) * 40 + 20} r="12" fill="white" className="shadow-lg" />
                    <circle cx={20 + (string - 1) * 24} cy={20 + (fret - 1) * 40 + 20} r="11" fill="#f59e0b" />
                    <text x={20 + (string - 1) * 24} y={20 + (fret - 1) * 40 + 24} textAnchor="middle" fill="black" fontSize="12" fontWeight="900">{label}</text>
                </g>
            ))}
        </svg>
    );
}

// Metronome Hook logic
function useMetronome(bpm: number) {
    const [isActive, setIsActive] = useState(false);
    const audioContextRef = useRef<AudioContext | null>(null);
    const nextTickTimeRef = useRef(0);
    const timerIDRef = useRef<number | null>(null);

    const playClick = (time: number) => {
        if (!audioContextRef.current) return;
        const osc = audioContextRef.current.createOscillator();
        const envelope = audioContextRef.current.createGain();

        osc.frequency.value = 1000;
        envelope.gain.value = 0.5;
        envelope.gain.exponentialRampToValueAtTime(0.01, time + 0.1);

        osc.connect(envelope);
        envelope.connect(audioContextRef.current.destination);

        osc.start(time);
        osc.stop(time + 0.1);
    };

    const scheduler = () => {
        if (!audioContextRef.current) return;
        while (nextTickTimeRef.current < audioContextRef.current.currentTime + 0.1) {
            playClick(nextTickTimeRef.current);
            nextTickTimeRef.current += 60.0 / bpm;
        }
        timerIDRef.current = window.setTimeout(scheduler, 25);
    };

    const toggleMetronome = () => {
        if (!isActive) {
            if (!audioContextRef.current) audioContextRef.current = new AudioContext();
            nextTickTimeRef.current = audioContextRef.current.currentTime;
            scheduler();
            setIsActive(true);
        } else {
            if (timerIDRef.current) clearTimeout(timerIDRef.current);
            setIsActive(false);
        }
    };

    useEffect(() => {
        return () => { if (timerIDRef.current) clearTimeout(timerIDRef.current); };
    }, []);

    return { isActive, toggleMetronome };
}

export default function PracticeRoom() {
    const supabase = createClient();
    const [isRecording, setIsRecording] = useState(false);
    const [feedback, setFeedback] = useState<string>('Ready to play?');
    const [detectedChord, setDetectedChord] = useState<string>('-');
    const [timeLeft, setTimeLeft] = useState(300); // 5 minutes
    const [sessionEnded, setSessionEnded] = useState(false);
    const [accuracyStats, setAccuracyStats] = useState<{ total: number; correct: number }>({ total: 0, correct: 0 });
    const [bpm, setBpm] = useState(80);
    const [pauses, setPauses] = useState(0);
    const [showSlowMo, setShowSlowMo] = useState(false);
    const [sessionLog, setSessionLog] = useState<{ time: string; event: string }[]>([]);

    const { isActive: isMetronomeOn, toggleMetronome } = useMetronome(bpm);
    const mediaRecorderRef = useRef<MediaRecorder | null>(null);
    const audioChunksRef = useRef<Blob[]>([]);

    const logEvent = (event: string) => {
        const timestamp = formatTime(timeLeft);
        setSessionLog(prev => [...prev, { time: timestamp, event }]);
    };

    useEffect(() => {
        if (timeLeft <= 0) {
            if (isRecording) stopRecording();
            setSessionEnded(true);
            return;
        }
        const interval = setInterval(() => {
            if (!sessionEnded && !showSlowMo) { // Pause timer if slow-mo modal is open
                setTimeLeft((prev) => prev - 1);
            }
        }, 1000);
        return () => clearInterval(interval);
    }, [timeLeft, isRecording, sessionEnded, showSlowMo]);

    const handleSlowMoToggle = () => {
        if (!showSlowMo) {
            setPauses(p => p + 1);
            logEvent('Pause for Slow-Mo Review');
        }
        setShowSlowMo(!showSlowMo);
    };

    useEffect(() => {
        if (sessionEnded) {
            handleSaveSession();
        }
    }, [sessionEnded]);

    const handleSaveSession = async () => {
        const { data: { user } } = await supabase.auth.getUser();
        if (!user) return;

        const duration = Math.floor((300 - timeLeft) / 60);
        const accuracy = accuracyStats.total > 0 ? (accuracyStats.correct / accuracyStats.total) * 100 : 0;

        const { error } = await supabase.from('sessions').insert([{
            user_id: user.id,
            duration_minutes: duration || 1,
            accuracy_score: accuracy,
            ai_feedback_summary: `Practice session complete! Accuracy: ${accuracy.toFixed(1)}%. Keep practicing that C Major!`
        }]);

        if (error) console.error('Failed to save session:', error);
        else setFeedback('Session saved! Great work today!');
    };

    const formatTime = (seconds: number) => {
        const m = Math.floor(seconds / 60);
        const s = seconds % 60;
        return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
    };

    const startRecording = async () => {
        try {
            const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
            const mediaRecorder = new MediaRecorder(stream);
            mediaRecorderRef.current = mediaRecorder;

            mediaRecorder.ondataavailable = (event) => {
                if (event.data.size > 0) audioChunksRef.current.push(event.data);
            };

            mediaRecorder.onstop = async () => {
                const audioBlob = new Blob(audioChunksRef.current, { type: 'audio/wav' });
                audioChunksRef.current = [];
                await sendAudioToBackend(audioBlob);
            };

            mediaRecorder.start(3000);
            setIsRecording(true);
            setFeedback('Listening to your playing...');

            const recordInterval = setInterval(() => {
                if (mediaRecorder.state === 'recording') {
                    mediaRecorder.stop();
                    mediaRecorder.start();
                }
            }, 3000);

            (mediaRecorderRef as any).interval = recordInterval;

        } catch (err) {
            console.error('Error accessing microphone:', err);
            setFeedback('Microphone access denied.');
        }
    };

    const stopRecording = () => {
        if (mediaRecorderRef.current) {
            clearInterval((mediaRecorderRef as any).interval);
            mediaRecorderRef.current.stop();
            mediaRecorderRef.current.stream.getTracks().forEach(track => track.stop());
            setIsRecording(false);
            setFeedback('Stopped.');
            setSessionEnded(true);
        }
    };

    const sendAudioToBackend = async (blob: Blob) => {
        const formData = new FormData();
        formData.append('audio', blob, 'recording.wav');

        try {
            const res = await fetch('http://localhost:8000/analyze-chord', {
                method: 'POST',
                body: formData,
            });
            const data = await res.json();

            setDetectedChord(data.chord);
            setAccuracyStats(prev => ({
                total: prev.total + 1,
                correct: prev.correct + (data.chord === 'C_Major' ? 1 : 0)
            }));

            if (data.is_muted) {
                setFeedback('Muted strings detected. Arch your fingers!');
            } else if (data.chord === 'C_Major') {
                setFeedback(`Perfect! Beautiful C Major Chord.`);
            } else if (data.chord !== 'Unknown') {
                setFeedback(`Heard ${data.chord}. Try shifting to C!`);
            } else {
                setFeedback('Play clearly for the AI coach...');
            }
        } catch (error) {
            console.error('Audio processing failed:', error);
            setFeedback('Server error processing audio.');
        }
    };

    return (
        <div className="flex flex-col h-full font-sans text-slate-100 max-w-4xl mx-auto">
            {/* Header */}
            <div className="flex justify-between items-center mb-8 pb-6 border-b border-slate-800">
                <Link href="/">
                    <button className="flex items-center gap-2 text-slate-400 hover:text-white font-black text-xs uppercase tracking-widest bg-slate-800 hover:bg-slate-700 px-4 py-2 rounded-xl transition-all">
                        <ChevronLeft size={16} /> Quit Session
                    </button>
                </Link>
                <div className="flex items-center gap-6">
                    <div className="text-right hidden md:block">
                        <p className="text-[10px] font-black text-amber-500 uppercase tracking-widest leading-none mb-1">DRILL ACCURACY</p>
                        <p className="text-sm font-bold text-slate-100">{accuracyStats.total > 0 ? ((accuracyStats.correct / accuracyStats.total) * 100).toFixed(0) : 0}%</p>
                    </div>
                    <div className="bg-slate-800/50 backdrop-blur-md border border-amber-500/20 px-6 py-2 rounded-2xl text-2xl font-black font-mono text-amber-500 shadow-xl shadow-amber-500/10">
                        {formatTime(timeLeft)}
                    </div>
                </div>
            </div>

            <div className="flex-1 flex flex-col md:flex-row gap-8 items-center justify-center py-6">
                {/* Visualizer & Chord Info */}
                <div className="flex-1 w-full space-y-8 animate-in fade-in slide-in-from-left-8 duration-700">
                    <div className="glass-card p-10 rounded-[3rem] relative overflow-hidden group">
                        <div className="absolute top-0 right-0 p-6">
                            <button className="text-slate-500 hover:text-amber-500 transition-colors">
                                <SettingsIcon size={24} />
                            </button>
                        </div>
                        <div className="text-center">
                            <div className="flex justify-center gap-3 mb-4">
                                <span className="text-[10px] font-black text-amber-500 uppercase tracking-widest bg-amber-500/10 px-4 py-1.5 rounded-full">TRANSITION MODE</span>
                                <span className="text-[10px] font-black text-emerald-500 uppercase tracking-widest bg-emerald-500/10 px-4 py-1.5 rounded-full">ACTIVE</span>
                            </div>
                            <div className="flex items-center justify-center gap-6 mb-2">
                                <h2 className="text-5xl font-black tracking-tighter text-white uppercase">C</h2>
                                <div className="flex flex-col items-center">
                                    <span className="text-xs font-black text-slate-500 uppercase tracking-widest mb-1">TO</span>
                                    <div className="w-12 h-0.5 bg-slate-700" />
                                </div>
                                <h2 className="text-5xl font-black tracking-tighter text-white uppercase">G</h2>
                            </div>
                            <p className="text-slate-400 font-medium mb-10 tracking-tight">Focus: Clean switching at {bpm} BPM</p>

                            <div className="flex gap-8 items-center justify-center">
                                <div className="relative inline-block opacity-60 scale-90 grayscale group-hover:grayscale-0 transition-all">
                                    <ChordDiagram chord="C_Major" />
                                </div>
                                <div className="text-4xl animate-pulse text-amber-500/50">→</div>
                                <div className="relative inline-block border-2 border-amber-500/20 rounded-[2rem] p-4 bg-amber-500/5">
                                    <div className="absolute inset-0 bg-amber-500/10 blur-[40px] rounded-full animate-pulse-slow -z-10" />
                                    <ChordDiagram chord="G_Major" />
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Feedback Area */}
                    <div className={`glass-card p-6 rounded-3xl text-center transition-all duration-500 border-2 ${feedback.includes('Perfect') ? 'border-emerald-500/50 bg-emerald-500/5' :
                        feedback.includes('Muted') ? 'border-rose-500/50 bg-rose-500/5' :
                            'border-slate-800'
                        }`}>
                        <p className={`text-xl font-bold tracking-tight ${feedback.includes('Perfect') ? 'text-emerald-400' :
                            feedback.includes('Muted') ? 'text-rose-400' :
                                'text-amber-500'
                            }`}>
                            {feedback}
                        </p>
                    </div>
                </div>

                {/* Vertical Control Bar */}
                <div className="w-full md:w-80 flex flex-col gap-6 animate-in fade-in slide-in-from-right-8 duration-700">
                    {/* Metronome Card */}
                    <div className="glass-card p-8 rounded-[2.5rem] bg-slate-900/60">
                        <div className="flex justify-between items-center mb-6">
                            <h3 className="font-black text-xs uppercase tracking-[0.2em] text-slate-400">Metronome</h3>
                            <button
                                onClick={toggleMetronome}
                                className={`w-12 h-6 rounded-full transition-all relative ${isMetronomeOn ? 'bg-amber-500' : 'bg-slate-700'}`}
                            >
                                <div className={`absolute top-1 w-4 h-4 rounded-full bg-white transition-all ${isMetronomeOn ? 'left-7' : 'left-1'}`} />
                            </button>
                        </div>

                        <div className="text-center mb-6">
                            <span className="text-4xl font-black text-white">{bpm}</span>
                            <span className="text-xs font-bold text-slate-500 ml-2 tracking-widest uppercase">BPM</span>
                        </div>

                        <input
                            type="range" min="40" max="220" value={bpm}
                            onChange={(e) => setBpm(parseInt(e.target.value))}
                            className="w-full accent-amber-500 mb-4 cursor-pointer"
                        />

                        <div className="flex justify-between text-[10px] font-black text-slate-600 uppercase tracking-widest px-1">
                            <span>Adagio</span>
                            <span>Allegro</span>
                            <span>Presto</span>
                        </div>
                    </div>

                    {/* Detected Status */}
                    <div className="glass-card p-8 rounded-[2.5rem] bg-slate-900/60 flex flex-col items-center">
                        <h3 className="font-black text-xs uppercase tracking-[0.2em] text-slate-400 mb-4">AI Detects</h3>
                        <div className={`text-3xl font-black font-mono transition-all duration-300 ${isRecording ? 'text-white' : 'text-slate-600'}`}>
                            {detectedChord || '-'}
                        </div>
                        {isRecording && (
                            <div className="flex gap-1 mt-4">
                                {[1, 2, 3, 4].map(i => (
                                    <div key={i} className="w-1 bg-amber-500/50 rounded-full animate-pulse" style={{ height: `${8 + Math.random() * 8}px`, animationDelay: `${i * 100}ms` }} />
                                ))}
                            </div>
                        )}
                    </div>

                    {/* Main Action Button */}
                    {!sessionEnded ? (
                        <button
                            onClick={isRecording ? stopRecording : startRecording}
                            className={`group relative w-full py-8 rounded-[2.5rem] flex flex-col items-center justify-center transition-all transform hover:scale-[1.02] active:scale-[0.98] shadow-2xl ${isRecording ? 'bg-rose-600 shadow-rose-600/20' : 'bg-emerald-600 shadow-emerald-600/20'
                                }`}
                        >
                            <div className="mb-2">
                                {isRecording ? <Square size={32} fill="white" /> : <Play size={32} fill="white" />}
                            </div>
                            <span className="font-black tracking-[0.2em] text-xs uppercase text-white">
                                {isRecording ? 'End Session' : 'Start Lesson'}
                            </span>
                        </button>
                    ) : (
                        <div className="w-full max-w-2xl animate-in fade-in zoom-in duration-500">
                            <div className="glass-card p-10 rounded-[3rem] border-amber-500/20 shadow-2xl shadow-amber-500/10">
                                <div className="text-center mb-8">
                                    <div className="w-20 h-20 bg-amber-500/20 rounded-full flex items-center justify-center text-4xl mx-auto mb-4 animate-bounce">🏆</div>
                                    <h2 className="text-3xl font-black tracking-tight text-white uppercase">Session Analysis</h2>
                                    <p className="text-slate-400 font-bold uppercase tracking-widest text-xs mt-2">15 Minute Daily Routine Complete</p>
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-10">
                                    <div className="bg-slate-900/60 p-6 rounded-3xl border border-slate-800">
                                        <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-1">ACCURACY</p>
                                        <p className="text-3xl font-black text-emerald-500">
                                            {accuracyStats.total > 0 ? ((accuracyStats.correct / accuracyStats.total) * 100).toFixed(0) : 0}%
                                        </p>
                                    </div>
                                    <div className="bg-slate-900/60 p-6 rounded-3xl border border-slate-800">
                                        <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-1">TIME SPENT</p>
                                        <p className="text-3xl font-black text-blue-500">
                                            {Math.floor((300 - timeLeft) / 60)}:{(300 - timeLeft) % 60 < 10 ? '0' : ''}{(300 - timeLeft) % 60}
                                        </p>
                                    </div>
                                    <div className="bg-slate-900/60 p-6 rounded-3xl border border-slate-800">
                                        <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-1">PAUSES</p>
                                        <p className="text-3xl font-black text-amber-500">{pauses}</p>
                                    </div>
                                </div>

                                <div className="space-y-4 mb-10">
                                    <h3 className="text-xs font-black text-slate-100 uppercase tracking-widest flex items-center gap-2">
                                        <span className="w-1.5 h-4 bg-amber-500 rounded-full" />
                                        STRUGGLE POINTS DETECTED
                                    </h3>
                                    <div className="bg-rose-500/5 border border-rose-500/20 p-4 rounded-2xl flex items-center justify-between">
                                        <div className="flex items-center gap-3">
                                            <span className="text-xl">🎸</span>
                                            <div>
                                                <p className="text-sm font-bold text-slate-100 uppercase">Muted Strings</p>
                                                <p className="text-[10px] text-slate-500 font-bold uppercase">Occurred 4 times during C Major</p>
                                            </div>
                                        </div>
                                        <button
                                            onClick={handleSlowMoToggle}
                                            className="text-[9px] font-black text-amber-500 bg-amber-500/10 px-4 py-2 rounded-full uppercase hover:bg-amber-500/20 transition-all border border-amber-500/30"
                                        >
                                            WATCH SLOW MO
                                        </button>
                                    </div>
                                </div>

                                {/* Practice Timestamps Log */}
                                <div className="space-y-4 mb-10">
                                    <h3 className="text-xs font-black text-slate-100 uppercase tracking-widest flex items-center gap-2">
                                        <span className="w-1.5 h-4 bg-blue-500 rounded-full" />
                                        PRACTICE TIMESTAMPS
                                    </h3>
                                    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 h-32 overflow-y-auto scrollbar-thin">
                                        {sessionLog.length > 0 ? (
                                            sessionLog.map((log, i) => (
                                                <div key={i} className="flex justify-between items-center py-2 border-b border-slate-800 last:border-0">
                                                    <span className="text-xs font-mono text-emerald-500">{log.time}</span>
                                                    <span className="text-[10px] font-black text-slate-400 uppercase">{log.event}</span>
                                                </div>
                                            ))
                                        ) : (
                                            <p className="text-xs text-slate-600 italic text-center py-8 underline underline-offset-4 decoration-slate-800 decoration-wavy">No pauses recorded during exercise</p>
                                        )}
                                    </div>
                                </div>

                                <Link href="/">
                                    <button className="w-full bg-gradient-to-r from-amber-500 to-orange-600 hover:from-amber-400 hover:to-orange-500 text-slate-950 font-black py-5 rounded-[2rem] shadow-xl shadow-amber-500/20 transition-all font-bold tracking-[0.2em] uppercase text-sm">
                                        SAVE & RETURN TO DASHBOARD
                                    </button>
                                </Link>
                            </div>
                        </div>
                    )}
                </div>
            </div>

            {/* Slow-Mo Modal */}
            {showSlowMo && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center p-8 backdrop-blur-3xl bg-slate-950/80 animate-in fade-in duration-500">
                    <div className="glass-card w-full max-w-4xl rounded-[3rem] border-amber-500/30 overflow-hidden relative">
                        <button
                            onClick={() => setShowSlowMo(false)}
                            className="absolute top-6 right-6 w-10 h-10 rounded-full bg-slate-900 flex items-center justify-center text-slate-400 hover:text-white transition-all z-10"
                        >
                            ✕
                        </button>
                        <div className="flex flex-col md:flex-row h-full">
                            <div className="flex-1 bg-black aspect-video flex items-center justify-center text-slate-700 relative group">
                                <div className="text-6xl group-hover:scale-110 transition-transform">📼</div>
                                <div className="absolute inset-x-0 bottom-0 p-8 bg-gradient-to-t from-slate-950 to-transparent">
                                    <span className="text-[10px] font-black text-amber-500 bg-amber-500/10 px-3 py-1 rounded uppercase tracking-[0.3em]">REVERSE ANGLE • 0.25X</span>
                                </div>
                            </div>
                            <div className="w-full md:w-80 p-8 flex flex-col justify-between">
                                <div>
                                    <h4 className="text-xl font-black text-white leading-none uppercase tracking-tighter mb-1">C Major Flow</h4>
                                    <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-6">Pro Technique Analysis</p>

                                    <div className="space-y-4">
                                        <div className="p-4 bg-slate-900/60 rounded-2xl border border-emerald-500/20">
                                            <p className="text-xs font-bold text-emerald-400 mb-1">Coach Key Point #1:</p>
                                            <p className="text-[11px] text-slate-300 leading-relaxed font-medium">Keep your wrist pushed forward to avoid touching the high E string.</p>
                                        </div>
                                        <div className="p-4 bg-slate-900/60 rounded-2xl border border-amber-500/20">
                                            <p className="text-xs font-bold text-amber-400 mb-1">Coach Key Point #2:</p>
                                            <p className="text-[11px] text-slate-300 leading-relaxed font-medium">Place fingers at the very edge of the frets for maximum resonance.</p>
                                        </div>
                                    </div>
                                </div>
                                <div className="flex gap-2">
                                    <button onClick={() => setShowSlowMo(false)} className="flex-1 bg-amber-500 py-4 rounded-2xl text-[10px] font-black text-amber-950 uppercase tracking-widest shadow-xl shadow-amber-500/20">I GOT IT</button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
