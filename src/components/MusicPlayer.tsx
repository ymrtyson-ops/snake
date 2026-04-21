import React, { useState, useRef, useEffect } from 'react';
import { Play, Pause, SkipForward, SkipBack, Volume2, VolumeX } from 'lucide-react';
import { dummyTracks } from '../data/music';

export default function MusicPlayer() {
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolume] = useState(0.5);
  const [isMuted, setIsMuted] = useState(false);
  const [progress, setProgress] = useState(0);

  const audioRef = useRef<HTMLAudioElement | null>(null);
  const currentTrack = dummyTracks[currentTrackIndex];

  useEffect(() => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.play().catch(e => console.error("Audio error:", e));
      } else {
        audioRef.current.pause();
      }
    }
  }, [isPlaying, currentTrackIndex]);

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = isMuted ? 0 : volume;
    }
  }, [volume, isMuted]);

  const handlePlayPause = () => setIsPlaying(!isPlaying);
  const handleNext = () => { setCurrentTrackIndex((prev) => (prev + 1) % dummyTracks.length); setIsPlaying(true); };
  const handlePrev = () => { setCurrentTrackIndex((prev) => (prev - 1 + dummyTracks.length) % dummyTracks.length); setIsPlaying(true); };

  const handleTimeUpdate = () => {
    if (audioRef.current) {
      const current = audioRef.current.currentTime;
      const duration = audioRef.current.duration;
      if (duration > 0) setProgress((current / duration) * 100);
    }
  };

  const handleTrackEnded = () => handleNext();

  return (
    <div className="flex flex-col h-full w-full justify-between space-y-6 font-terminal">
      <div className="border-4 border-[#FF00FF] bg-black flex-1 p-5 flex flex-col shadow-[8px_8px_0_#00FFFF]">
         <h3 className="text-xl font-pixel uppercase text-[#00FFFF] mb-6 inline-block bg-[#00FFFF]/10 px-2 py-1 select-none">
           [ AUDIO_BUFFER ]
         </h3>
         
         <div className="space-y-4 overflow-y-auto pr-2 flex-1">
            {dummyTracks.map((track, idx) => (
              <div 
                key={track.id}
                onClick={() => { setCurrentTrackIndex(idx); setIsPlaying(true); }}
                className={`p-3 border-2 transition-none cursor-pointer flex items-center space-x-4 ${idx === currentTrackIndex ? 'border-[#00FFFF] bg-[#00FFFF]/20' : 'border-[#FF00FF]/30 hover:border-[#FF00FF] hover:bg-[#FF00FF]/10'}`}
              >
                 <div className={`w-12 h-12 flex items-center justify-center font-pixel text-lg ${idx === currentTrackIndex ? 'bg-[#00FFFF] text-black' : 'bg-[#FF00FF] text-black opacity-50'}`}>
                   {(idx + 1).toString().padStart(2, '0')}
                 </div>
                 
                 <div className="flex-1 min-w-0 pr-2">
                    <p className={`text-2xl truncate ${idx === currentTrackIndex ? 'text-[#00FFFF] font-bold' : 'text-[#FF00FF] opacity-70'}`}>
                      {track.title}
                    </p>
                    <p className="text-lg opacity-70 uppercase tracking-widest text-white">{track.artist}</p>
                 </div>
                 
                 {idx === currentTrackIndex && (
                   <div className="w-4 h-4 bg-[#00FFFF] animate-ping shrink-0" />
                 )}
              </div>
            ))}
         </div>
         
         <div className="mt-4 pt-4 shrink-0 border-t-4 border-[#FF00FF]">
            <div className="w-full h-4 bg-black border-2 border-[#00FFFF] overflow-hidden cursor-pointer relative">
              <div 
                className="h-full bg-[#00FFFF] transition-none"
                style={{ width: `${progress}%` }}
              />
              <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNCIgaGVpZ2h0PSI0IiB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciPjxyZWN0IHdpZHRoPSIyIiBoZWlnaHQ9IjQiIGZpbGw9InJnYmEoMCwwLDAsMC4zKSIvPjwvc3ZnPg==')] opacity-50"></div>
            </div>
            
            <div className="flex justify-between mt-3 text-lg font-pixel text-[#00FFFF]">
               <span>
                 {audioRef.current ? Math.floor(audioRef.current.currentTime / 60) : 0}:
                 {audioRef.current ? Math.floor(audioRef.current.currentTime % 60).toString().padStart(2, '0') : '00'}
               </span>
               <span>{currentTrack.duration}</span>
            </div>
         </div>
      </div>
      
      {/* Player Section */}
      <footer className="border-4 border-[#00FFFF] bg-black p-4 flex items-center justify-between px-6 shrink-0 mt-auto shadow-[8px_8px_0_#FF00FF]">
         <div className="flex items-center space-x-6">
            <button onClick={handlePrev} className="text-[#FF00FF] hover:text-[#00FFFF] hover:scale-110 active:scale-95 transition-transform">
               <SkipBack className="w-8 h-8" />
            </button>
            <button 
               onClick={handlePlayPause}
               className={`w-16 h-16 border-4 border-[#00FFFF] flex items-center justify-center hover:bg-[#00FFFF] hover:text-black transition-colors shrink-0 ${isPlaying ? 'bg-[#FF00FF] text-black border-[#FF00FF]' : 'bg-black text-[#00FFFF]'}`}
            >
               {isPlaying ? <Pause className="w-8 h-8" /> : <Play className="w-8 h-8 ml-1" />}
            </button>
            <button onClick={handleNext} className="text-[#FF00FF] hover:text-[#00FFFF] hover:scale-110 active:scale-95 transition-transform">
               <SkipForward className="w-8 h-8" />
            </button>
         </div>
         
         <div className="flex items-center space-x-4 w-40 hidden sm:flex">
            <button onClick={() => setIsMuted(!isMuted)} className="text-[#00FFFF] hover:text-[#FF00FF]">
              {isMuted ? <VolumeX className="w-6 h-6" /> : <Volume2 className="w-6 h-6" />}
            </button>
            <div className="flex-1 relative flex items-center">
              <input 
                type="range" 
                min="0" 
                max="1" 
                step="0.01" 
                value={isMuted ? 0 : volume}
                onChange={(e) => setVolume(parseFloat(e.target.value))}
                className="w-full absolute inset-0 opacity-0 cursor-pointer z-10"
              />
              <div className="w-full h-3 border-2 border-[#FF00FF] bg-black">
                 <div className="h-full bg-[#FF00FF] pointer-events-none" style={{ width: `${(isMuted ? 0 : volume) * 100}%` }} />
              </div>
            </div>
         </div>
      </footer>
      
      <audio
        ref={audioRef}
        src={currentTrack.url}
        onTimeUpdate={handleTimeUpdate}
        onEnded={handleTrackEnded}
      />
    </div>
  );
}
