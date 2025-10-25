
import React from 'react';

const WelcomeScreen: React.FC = () => {
    return (
        <div className="min-h-screen flex items-center justify-center p-4 bg-[color:var(--background)]">
            <div className="glass-effect p-8 md:p-12 rounded-2xl text-center max-w-3xl shadow-2xl animate-slide-in opacity-0">
                <h1 className="font-black text-transparent bg-clip-text bg-gradient-to-r from-[color:var(--primary)] to-[color:var(--secondary)] text-4xl md:text-5xl lg:text-6xl mb-4">
                    Welcome to The Guided MCQ by Dr. Eyad Yahia
                </h1>
                <p className="text-lg md:text-xl text-[color:var(--foreground)] opacity-80 mb-8">
                    Open a new world of active learning and guided study sessions.
                </p>
                <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
                    <a
                        href="https://ai.studio/apps/drive/1BGBBvmDAdh8BHLKKEp4pOWLK3pAc5EOt"
                        target="_blank"
                        rel="noopener noreferrer"
                        role="button"
                        className="neon-btn w-full sm:w-auto text-center inline-block text-xl font-bold text-[color:var(--primary)] bg-transparent border-2 border-[color:var(--primary)] rounded-lg px-10 py-4 transition-all duration-300 ease-in-out hover:-translate-y-1 hover:bg-[color:var(--primary)] hover:text-[color:var(--background)]"
                    >
                        Enter the Hub
                    </a>
                    <a
                        href="https://youtu.be/C1-vls-a9Tk"
                        target="_blank"
                        rel="noopener noreferrer"
                        role="button"
                        className="neon-btn-secondary w-full sm:w-auto text-center inline-block text-xl font-bold text-[color:var(--secondary)] bg-transparent border-2 border-[color:var(--secondary)] rounded-lg px-10 py-4 transition-all duration-300 ease-in-out hover:-translate-y-1 hover:bg-[color:var(--secondary)] hover:text-[color:var(--background)]"
                    >
                        Watch Demo
                    </a>
                </div>
            </div>
        </div>
    );
};

export default WelcomeScreen;
