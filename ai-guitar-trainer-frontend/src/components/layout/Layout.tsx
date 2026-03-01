'use client'
import Link from 'next/link'
import { Activity, LayoutDashboard, Settings, User, LogOut, Music, PlayCircle, Music2, Users, Award } from 'lucide-react'
import { createClient } from '@/utils/supabase/client'
import { useEffect, useState } from 'react'

export function Layout({ children }: { children: React.ReactNode }) {
    const [user, setUser] = useState<any>(null)
    const supabase = createClient()

    useEffect(() => {
        supabase.auth.getUser().then(({ data }) => {
            setUser(data?.user)
        })

        // Listen for auth changes
        const { data: authListener } = supabase.auth.onAuthStateChange(
            (event, session) => {
                setUser(session?.user ?? null)
            }
        )

        return () => {
            authListener?.subscription.unsubscribe()
        }
    }, [supabase])

    const handleLogout = async () => {
        await supabase.auth.signOut()
        window.location.href = '/login'
    }
    return (
        <div className="flex min-h-screen bg-slate-950 text-slate-100 font-sans selection:bg-amber-500/30">
            {/* Sidebar (Desktop) */}
            <aside className="hidden md:flex flex-col w-72 border-r border-slate-800 bg-slate-900/40 backdrop-blur-xl">
                <div className="p-8">
                    <h1 className="text-2xl font-black text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-orange-500 flex items-center gap-3">
                        <span className="text-3xl">🎸</span>
                        <span className="tracking-tighter">GUITAR AI</span>
                    </h1>
                </div>

                <nav className="flex-1 px-6 space-y-3 mt-4">
                    <Link href="/" className="group flex items-center gap-4 px-4 py-3 text-slate-400 hover:text-white hover:bg-slate-800/50 rounded-xl transition-all duration-300">
                        <LayoutDashboard size={22} className="group-hover:text-amber-500 transition-colors" />
                        <span className="font-medium">Dashboard</span>
                    </Link>
                    <Link href="/practice" className="group flex items-center gap-4 px-4 py-3 text-slate-400 hover:text-white hover:bg-slate-800/50 rounded-xl transition-all duration-300">
                        <Activity size={22} className="group-hover:text-emerald-500 transition-colors" />
                        <span className="font-medium">Practice Room</span>
                    </Link>
                    <Link href="/chords" className="group flex items-center gap-4 px-4 py-3 text-slate-400 hover:text-white hover:bg-slate-800/50 rounded-xl transition-all duration-300">
                        <Music size={22} className="group-hover:text-amber-400 transition-colors" />
                        <span className="font-medium">Chord Library</span>
                    </Link>
                    <Link href="/songs" className="group flex items-center gap-4 px-4 py-3 text-slate-400 hover:text-white hover:bg-slate-800/50 rounded-xl transition-all duration-300">
                        <PlayCircle size={22} className="group-hover:text-amber-500 transition-colors" />
                        <span className="font-medium">Song Database</span>
                    </Link>
                    <Link href="/backing-tracks" className="group flex items-center gap-4 px-4 py-3 text-slate-400 hover:text-white hover:bg-slate-800/50 rounded-xl transition-all duration-300">
                        <Music2 size={22} className="group-hover:text-amber-400 transition-colors" />
                        <span className="font-medium">Backing Tracks</span>
                    </Link>
                    <Link href="/community" className="group flex items-center gap-4 px-4 py-3 text-slate-400 hover:text-white hover:bg-slate-800/50 rounded-xl transition-all duration-300">
                        <Users size={22} className="group-hover:text-amber-500 transition-colors" />
                        <span className="font-medium">Community Hub</span>
                    </Link>
                    <Link href="/certification" className="group flex items-center gap-4 px-4 py-3 text-slate-400 hover:text-white hover:bg-slate-800/50 rounded-xl transition-all duration-300">
                        <Award size={22} className="group-hover:text-emerald-500 transition-colors" />
                        <span className="font-medium">Certification</span>
                    </Link>
                </nav>

                <div className="p-6 border-t border-slate-800/50 m-4 glass-card rounded-2xl">
                    {user ? (
                        <div className="flex flex-col gap-4">
                            <div className="flex items-center gap-3 px-2">
                                <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-amber-500 to-orange-600 flex items-center justify-center text-white font-bold shadow-lg shadow-amber-500/20">
                                    {user.email?.charAt(0).toUpperCase()}
                                </div>
                                <div className="flex flex-col overflow-hidden">
                                    <span className="text-xs text-slate-500 uppercase font-bold tracking-widest leading-none mb-1">PRO PLAN</span>
                                    <span className="text-sm font-semibold truncate text-slate-200">{user.email}</span>
                                </div>
                            </div>
                            <button onClick={handleLogout} className="flex items-center gap-3 px-4 py-2.5 text-sm text-rose-400 hover:text-rose-300 hover:bg-rose-500/10 rounded-lg transition-all w-full text-left font-medium">
                                <LogOut size={18} />
                                <span>Sign Out</span>
                            </button>
                        </div>
                    ) : (
                        <Link href="/login" className="flex items-center gap-3 px-4 py-3 text-sm text-amber-500 hover:bg-amber-500/10 rounded-xl transition-all font-bold">
                            <User size={20} />
                            <span>Sign In</span>
                        </Link>
                    )}
                </div>
            </aside>

            {/* Main Content */}
            <main className="flex-1 flex flex-col min-h-screen relative overflow-hidden">
                {/* Decorative background glow */}
                <div className="absolute top-[-10%] right-[-10%] w-[40%] h-[40%] bg-amber-500/5 blur-[120px] rounded-full -z-10 pointer-events-none" />
                <div className="absolute bottom-[-5%] left-[-5%] w-[30%] h-[30%] bg-blue-500/5 blur-[100px] rounded-full -z-10 pointer-events-none" />

                {/* Mobile Header */}
                <header className="md:hidden flex items-center justify-between p-5 glass sticky top-0 z-50">
                    <h1 className="text-xl font-black text-amber-500">🎸 GUITAR AI</h1>
                    {user ? (
                        <div className="w-9 h-9 rounded-full bg-amber-500 flex items-center justify-center text-white font-bold text-sm">
                            {user.email?.charAt(0).toUpperCase()}
                        </div>
                    ) : (
                        <button className="text-slate-400">
                            <User size={26} />
                        </button>
                    )}
                </header>

                <div className="flex-1 overflow-auto p-6 md:p-10 relative">
                    {children}
                </div>

                {/* Mobile Bottom Nav */}
                <nav className="md:hidden flex justify-around items-center p-4 glass-card m-4 rounded-2xl sticky bottom-4 z-50 shadow-2xl">
                    <Link href="/" className="flex flex-col items-center text-slate-400 hover:text-amber-500 transition-colors">
                        <LayoutDashboard size={24} />
                        <span className="text-[10px] mt-1 font-bold">Home</span>
                    </Link>
                    <Link href="/practice" className="flex flex-col items-center text-slate-400 hover:text-emerald-500 transition-colors">
                        <Activity size={24} />
                        <span className="text-[10px] mt-1 font-bold">Practice</span>
                    </Link>
                    <div className="flex flex-col items-center text-slate-400">
                        <Settings size={24} />
                        <span className="text-[10px] mt-1 font-bold">More</span>
                    </div>
                </nav>
            </main>
        </div>
    )
}
