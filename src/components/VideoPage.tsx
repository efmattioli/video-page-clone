import React from 'react';
import { Menu, Search, Video, Bell, User, Mic } from 'lucide-react';
import { VideoPlayer } from './VideoPlayer';
import { ChannelInfo } from './ChannelInfo';
import { VideoDescription } from './VideoDescription';
import { CommentsSection } from './CommentsSection';
import { RecommendedSidebar } from './RecommendedSidebar';
export function VideoPage() {
  return (
    <div className="min-h-screen bg-white text-[#0F0F0F] font-sans">
      {/* Navigation Bar */}
      <nav className="fixed top-0 left-0 right-0 h-14 bg-white/95 backdrop-blur-sm flex items-center justify-between px-4 md:px-6 z-50 border-b border-gray-100">
        <div className="flex items-center gap-4">
          <button className="p-2 hover:bg-gray-100 rounded-full transition-colors">
            <Menu className="w-6 h-6 text-[#0F0F0F]" />
          </button>
          <div className="flex items-center gap-1 cursor-pointer">
            <div className="w-8 h-6 bg-[#3B82F6] rounded-lg flex items-center justify-center">
              <div className="w-0 h-0 border-t-[4px] border-t-transparent border-l-[8px] border-l-white border-b-[4px] border-b-transparent ml-0.5"></div>
            </div>
            <span className="text-xl font-bold tracking-tight font-heading">
              Tube
            </span>
          </div>
        </div>

        <div className="hidden md:flex items-center flex-1 max-w-2xl mx-8">
          <div className="flex w-full">
            <div className="flex-1 flex items-center px-4 bg-white border border-gray-300 rounded-l-full focus-within:border-[#3B82F6] shadow-inner transition-colors">
              <input
                type="text"
                placeholder="Search"
                className="w-full py-2 bg-transparent outline-none text-[#0F0F0F]" />

            </div>
            <button className="px-6 bg-gray-50 border border-l-0 border-gray-300 rounded-r-full hover:bg-gray-100 transition-colors">
              <Search className="w-5 h-5 text-[#606060]" />
            </button>
          </div>
          <button className="ml-4 p-2 bg-gray-50 hover:bg-gray-100 rounded-full transition-colors">
            <Mic className="w-5 h-5 text-[#0F0F0F]" />
          </button>
        </div>

        <div className="flex items-center gap-2 md:gap-4">
          <button className="hidden md:flex p-2 hover:bg-gray-100 rounded-full transition-colors">
            <Video className="w-6 h-6 text-[#0F0F0F]" />
          </button>
          <button className="hidden md:flex p-2 hover:bg-gray-100 rounded-full transition-colors relative">
            <Bell className="w-6 h-6 text-[#0F0F0F]" />
            <span className="absolute top-1 right-1 w-2 h-2 bg-[#3B82F6] rounded-full border border-white"></span>
          </button>
          <button className="md:hidden p-2 hover:bg-gray-100 rounded-full transition-colors">
            <Search className="w-6 h-6 text-[#0F0F0F]" />
          </button>
          <div className="w-8 h-8 bg-[#3B82F6] text-white rounded-full flex items-center justify-center font-bold text-sm cursor-pointer">
            B
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="pt-20 px-4 md:px-6 pb-8 max-w-[1400px] mx-auto">
        <div className="flex flex-col lg:flex-row gap-6">
          {/* Left Column: Video & Info */}
          <div className="flex-1 min-w-0">
            <VideoPlayer />
            <ChannelInfo />
            <VideoDescription />
            <CommentsSection />
          </div>

          {/* Right Column: Recommendations */}
          <div className="w-full lg:w-[380px] flex-shrink-0">
            <RecommendedSidebar />
          </div>
        </div>
      </main>
    </div>);

}