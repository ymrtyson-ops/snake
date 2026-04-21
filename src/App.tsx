import React from 'react';
import SnakeGame from './components/SnakeGame';
import MusicPlayer from './components/MusicPlayer';

export default function App() {
  return (
    <div className="min-h-screen bg-[#000000] text-white flex flex-col p-4 md:p-6 font-terminal overflow-hidden items-center relative selection:bg-[#FF00FF] selection:text-black w-full h-full">
      <div className="static-noise" />
      <div className="crt-line" />

      <div className="flex flex-col h-full w-full max-w-7xl relative space-y-6 flex-1 z-10 screen-tear">
        <header className="w-full flex justify-between items-end shrink-0 border-b-4 border-[#00FFFF] pb-4">
          <div className="flex flex-col">
             <h1 className="text-3xl md:text-5xl font-pixel uppercase glitch" data-text="SERPENT_OS.EXE">
               SERPENT_OS.EXE
             </h1>
             <p className="text-sm tracking-widest text-[#FF00FF] mt-3 font-pixel">++ AUDIO_SYNC_MODULE_v3.1.4 ++</p>
          </div>
          <div className="hidden md:flex border-4 border-[#FF00FF] p-3 bg-black items-center space-x-4 shadow-[4px_4px_0_#00FFFF]">
             <div className="text-right">
                <span className="block text-xs uppercase text-[#00FFFF] font-pixel">SYS_STATUS</span>
                <span className="text-2xl animate-pulse text-[#FF00FF] font-pixel">ACTIVE</span>
             </div>
          </div>
        </header>

        <main className="w-full flex flex-col lg:flex-row gap-8 flex-1 min-h-0 overflow-y-auto lg:overflow-hidden">
          <section className="flex-[2] border-4 border-[#00FFFF] bg-black p-2 flex flex-col relative overflow-hidden items-center justify-center min-h-[500px] lg:min-h-0 shadow-[8px_8px_0_#FF00FF]">
             <SnakeGame />
          </section>

          <section className="flex-[1] flex flex-col h-full min-h-[400px]">
            <MusicPlayer />
          </section>
        </main>
      </div>
    </div>
  );
}
