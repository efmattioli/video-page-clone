import React, { useState, useRef } from 'react';
import {
  ThumbsUp,
  ThumbsDown,
  Share2,
  Download,
  MoreHorizontal,
  Bell } from
'lucide-react';
export function ChannelInfo() {
  const [avatarSrc, setAvatarSrc] = useState<string>(
    'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80'
  );
  const [isSubscribed, setIsSubscribed] = useState(false);
  const [likes, setLikes] = useState(12400);
  const [isLiked, setIsLiked] = useState(false);
  const [isDisliked, setIsDisliked] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const handleAvatarChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const url = URL.createObjectURL(file);
      setAvatarSrc(url);
    }
  };
  const handleLike = () => {
    if (isLiked) {
      setLikes((prev) => prev - 1);
      setIsLiked(false);
    } else {
      setLikes((prev) => prev + 1);
      setIsLiked(true);
      if (isDisliked) setIsDisliked(false);
    }
  };
  const handleDislike = () => {
    setIsDisliked(!isDisliked);
    if (isLiked) {
      setLikes((prev) => prev - 1);
      setIsLiked(false);
    }
  };
  return (
    <div className="mt-4 pb-4 border-b border-gray-100">
      <h1 className="text-xl md:text-2xl font-bold text-[#0F0F0F] mb-3 font-heading">
        How To Clean a White Dress
      </h1>

      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        {/* Channel Info */}
        <div className="flex items-center gap-3">
          <div
            className="relative group cursor-pointer"
            onClick={() => fileInputRef.current?.click()}>

            <img
              src={avatarSrc}
              alt="Channel Avatar"
              className="w-10 h-10 rounded-full object-cover ring-2 ring-transparent group-hover:ring-[#3B82F6] transition-all" />

            <div className="absolute inset-0 bg-black/30 rounded-full opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity">
              <span className="text-white text-[8px] font-bold">EDIT</span>
            </div>
            <input
              type="file"
              ref={fileInputRef}
              onChange={handleAvatarChange}
              accept="image/*"
              className="hidden" />

          </div>

          <div className="flex flex-col">
            <h3 className="font-bold text-[#0F0F0F] text-base font-heading leading-tight">
              Madly May
            </h3>
            <span className="text-xs text-[#606060]">1.2M subscribers</span>
          </div>

          <button
            onClick={() => setIsSubscribed(!isSubscribed)}
            className={`ml-4 px-4 py-2 rounded-full text-sm font-medium transition-all ${isSubscribed ? 'bg-gray-100 text-[#0F0F0F] hover:bg-gray-200 flex items-center gap-2' : 'bg-[#0F0F0F] text-white hover:bg-[#3B82F6]'}`}>

            {isSubscribed ?
            <>
                <Bell className="w-4 h-4" />
                Subscribed
              </> :

            'Subscribe'
            }
          </button>
        </div>

        {/* Actions */}
        <div className="flex items-center gap-2 overflow-x-auto pb-2 md:pb-0 scrollbar-hide">
          <div className="flex items-center bg-gray-100 rounded-full h-9">
            <button
              onClick={handleLike}
              className={`flex items-center gap-2 px-4 h-full rounded-l-full hover:bg-gray-200 transition-colors border-r border-gray-300 ${isLiked ? 'text-[#3B82F6]' : 'text-[#0F0F0F]'}`}>

              <ThumbsUp
                className={`w-4 h-4 ${isLiked ? 'fill-current' : ''}`} />

              <span className="text-sm font-medium">
                {likes.toLocaleString()}
              </span>
            </button>
            <button
              onClick={handleDislike}
              className={`px-4 h-full rounded-r-full hover:bg-gray-200 transition-colors ${isDisliked ? 'text-[#3B82F6]' : 'text-[#0F0F0F]'}`}>

              <ThumbsDown
                className={`w-4 h-4 ${isDisliked ? 'fill-current' : ''}`} />

            </button>
          </div>

          <button className="flex items-center gap-2 px-4 h-9 bg-gray-100 hover:bg-gray-200 rounded-full text-[#0F0F0F] transition-colors whitespace-nowrap">
            <Share2 className="w-4 h-4" />
            <span className="text-sm font-medium">Share</span>
          </button>

          <button className="flex items-center gap-2 px-4 h-9 bg-gray-100 hover:bg-gray-200 rounded-full text-[#0F0F0F] transition-colors whitespace-nowrap">
            <Download className="w-4 h-4" />
            <span className="text-sm font-medium">Save</span>
          </button>

          <button className="flex items-center justify-center w-9 h-9 bg-gray-100 hover:bg-gray-200 rounded-full text-[#0F0F0F] transition-colors">
            <MoreHorizontal className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>);

}