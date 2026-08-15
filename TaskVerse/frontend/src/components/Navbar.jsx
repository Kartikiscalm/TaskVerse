import React from 'react';
import { NavLink } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { RocketIcon, HomeIcon, ListIcon, TrophyIcon, UserIcon, UsersIcon, SettingsIcon, LogOutIcon, TrendingUp } from 'lucide-react';
import StarBorder from './StarBorder';

const Navbar = () => {
    const { logout, user } = useAuth();

    return (
        <div className="fixed top-0 left-0 right-0 z-50 flex justify-center pt-8 px-8 pointer-events-none">
            <nav className="rounded-[4rem] px-24 py-10 pointer-events-auto flex items-center justify-between w-full max-w-[2000px] shadow-[0_50px_100px_-20px_rgba(0,0,0,0.4)] border border-white/40 dark:border-white/10 bg-white/10 dark:bg-black/30 backdrop-blur-[60px] transition-all duration-1000 ease-in-out">
                <div className="flex items-center ml-4">
                    <span className="hidden lg:block text-4xl font-black font-outfit tracking-tighter text-gradient leading-none">TaskVerse</span>
                </div>

                <div className="flex items-center gap-6 p-2 rounded-[2.5rem]">
                    <StarBorder as="div" color="cyan" speed="5s">
                        <NavLink to="/dashboard" className={({ isActive }) => isActive ? "flex items-center space-x-2 text-cyan-400" : "flex items-center space-x-2 text-gray-400 hover:text-white"}>
                            <HomeIcon className="w-5 h-5 stroke-[2.5]" /> <span className="hidden md:block">Home</span>
                        </NavLink>
                    </StarBorder>
                    <StarBorder as="div" color="cyan" speed="5s">
                        <NavLink to="/tasks" className={({ isActive }) => isActive ? "flex items-center space-x-2 text-cyan-400" : "flex items-center space-x-2 text-gray-400 hover:text-white"}>
                            <ListIcon className="w-5 h-5 stroke-[2.5]" /> <span className="hidden md:block">Quests</span>
                        </NavLink>
                    </StarBorder>
                    <StarBorder as="div" color="cyan" speed="5s">
                        <NavLink to="/groups" className={({ isActive }) => isActive ? "flex items-center space-x-2 text-cyan-400" : "flex items-center space-x-2 text-gray-400 hover:text-white"}>
                            <UsersIcon className="w-5 h-5 stroke-[2.5]" /> <span className="hidden md:block">Squad</span>
                        </NavLink>
                    </StarBorder>
                    <StarBorder as="div" color="cyan" speed="5s">
                        <NavLink to="/leaderboard" className={({ isActive }) => isActive ? "flex items-center space-x-2 text-cyan-400" : "flex items-center space-x-2 text-gray-400 hover:text-white"}>
                            <TrophyIcon className="w-5 h-5 stroke-[2.5]" /> <span className="hidden md:block">Ranks</span>
                        </NavLink>
                    </StarBorder>
                    <StarBorder as="div" color="cyan" speed="5s">
                        <NavLink to="/audit" className={({ isActive }) => isActive ? "flex items-center space-x-2 text-cyan-400" : "flex items-center space-x-2 text-gray-400 hover:text-white"}>
                            <TrendingUp className="w-5 h-5 stroke-[2.5]" /> <span className="hidden md:block">Progress</span>
                        </NavLink>
                    </StarBorder>
                    <StarBorder as="div" color="cyan" speed="5s">
                        <NavLink to="/settings" className={({ isActive }) => isActive ? "flex items-center space-x-2 text-cyan-400" : "flex items-center space-x-2 text-gray-400 hover:text-white"}>
                            <SettingsIcon className="w-5 h-5 stroke-[2.5]" /> <span className="hidden md:block">Settings</span>
                        </NavLink>
                    </StarBorder>
                </div>

                <div className="flex items-center space-x-6">
                    <div className="hidden lg:flex items-center gap-4">
                        <div className="flex flex-col items-end">
                            <span className="text-[10px] text-[#86868B] dark:text-[#A1A1A6] font-bold uppercase tracking-widest leading-none mb-1">Currency</span>
                            <span className="text-black dark:text-white font-black text-lg tracking-tighter leading-none">{user?.currency || 0}🪙</span>
                        </div>
                        <div className="w-px h-8 bg-black/10 dark:bg-white/10"></div>
                        <div className="flex flex-col items-end">
                            <span className="text-[10px] text-[#86868B] dark:text-[#A1A1A6] font-bold uppercase tracking-widest leading-none mb-1">Streak</span>
                            <span className="text-black dark:text-white font-black text-lg tracking-tighter leading-none">{user?.streak || 0}🔥</span>
                        </div>
                    </div>
                    <button
                        onClick={logout}
                        className="w-12 h-12 rounded-[1.25rem] flex items-center justify-center text-[#FF453A] hover:bg-red-500/10 transition-all active:scale-90"
                        title="Logout"
                    >
                        <LogOutIcon className="w-6 h-6 stroke-[2.5]" />
                    </button>
                </div>
            </nav>
        </div>
    );
};

export default Navbar;
