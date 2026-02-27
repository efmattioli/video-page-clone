import React, { useState, useRef } from 'react';
import { Play, Upload, Volume2, Maximize } from 'lucide-react';
export function VideoPlayer() {
  const [videoSrc, setVideoSrc] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const url = URL.createObjectURL(file);
      setVideoSrc(url);
    }
  };
  const triggerUpload = () => {
    fileInputRef.current?.click();
  };
  return (
    <div className="relative w-full aspect-video bg-black rounded-xl overflow-hidden group shadow-sm">
      {videoSrc ?
      <video
        src={videoSrc}
        className="w-full h-full object-cover"
        controls
        autoPlay /> :


      <div className="w-full h-full flex flex-col items-center justify-center bg-neutral-900 text-white">
          <div className="w-16 h-16 rounded-full bg-white/10 flex items-center justify-center mb-4 backdrop-blur-sm">
            <Play className="w-6 h-6 text-white ml-1" fill="currentColor" />
          </div>
          <p className="text-neutral-400 font-medium">No video selected</p>
        </div>
      }

      {/* Custom Upload Button Overlay */}
      <div className="absolute bottom-4 right-4 z-10">
        <input
          type="file"
          ref={fileInputRef}
          onChange={handleFileChange}
          accept="video/*"
          className="hidden" />

        <button
          onClick={triggerUpload}
          className="flex items-center gap-2 px-4 py-2 bg-[#3B82F6] hover:bg-[#2563EB] text-white rounded-full text-sm font-medium transition-colors shadow-lg">

          <Upload className="w-4 h-4" />
          {videoSrc ? 'Swap Video' : 'Upload Video'}
        </button>
      </div>

      {/* Fake controls overlay for aesthetic if no video */}
      {!videoSrc &&
      <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
          <div className="flex items-center justify-between text-white">
            <div className="flex items-center gap-4">
              <Play className="w-5 h-5 fill-white" />
              <Volume2 className="w-5 h-5" />
              <span className="text-xs">0:00 / 0:00</span>
            </div>
            <Maximize className="w-5 h-5" />
          </div>
          <div className="w-full h-1 bg-white/20 mt-3 rounded-full overflow-hidden">
            <div className="w-0 h-full bg-[#3B82F6]"></div>
          </div>
        </div>
      }
    </div>);

}