import React from 'react';
import { MoreVertical, CheckCircle2 } from 'lucide-react';
const VIDEOS = [
{
  id: 1,
  title: '10 Wardrobe Essentials for 2024',
  channel: 'Madly May',
  views: '245K views',
  time: '1 month ago',
  duration: '12:45',
  thumbnail:
  'https://images.unsplash.com/photo-1483985988355-763728e1935b?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80'
},
{
  id: 2,
  title: 'My Minimalist Apartment Tour',
  channel: 'Jessica Neistadt',
  views: '1.2M views',
  time: '3 months ago',
  duration: '15:20',
  thumbnail:
  'https://images.unsplash.com/photo-1502005229762-cf1afd38088d?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80'
},
{
  id: 3,
  title: 'How to Style a White Shirt',
  channel: 'Style Edit',
  views: '89K views',
  time: '5 days ago',
  duration: '8:12',
  thumbnail:
  'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80'
},
{
  id: 4,
  title: 'Morning Routine: Productive & Calm',
  channel: 'Madly May',
  views: '560K views',
  time: '6 months ago',
  duration: '18:30',
  thumbnail:
  'https://images.unsplash.com/photo-1506126613408-eca07ce68773?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80'
},
{
  id: 5,
  title: 'Thrift Flip: Oversized to Fitted',
  channel: 'Coolirpa',
  views: '3.4M views',
  time: '1 year ago',
  duration: '14:15',
  thumbnail:
  'https://images.unsplash.com/photo-1556905055-8f358a7a47b2?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80'
},
{
  id: 6,
  title: 'Best Natural Detergents Ranked',
  channel: 'Eco Living',
  views: '45K views',
  time: '2 weeks ago',
  duration: '10:05',
  thumbnail:
  'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80'
},
{
  id: 7,
  title: 'Organize Your Closet Like a Pro',
  channel: 'The Home Edit',
  views: '890K views',
  time: '4 months ago',
  duration: '22:10',
  thumbnail:
  'https://images.unsplash.com/photo-1556911220-e15b29be8c8f?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80'
},
{
  id: 8,
  title: 'Spring Fashion Trends 2024',
  channel: 'Vogue',
  views: '2.1M views',
  time: '1 week ago',
  duration: '11:45',
  thumbnail:
  'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80'
}];

const CATEGORIES = [
'All',
'From Madly May',
'Fashion',
'Cleaning',
'Lifestyle',
'Vlogs'];

export function RecommendedSidebar() {
  return (
    <div className="w-full">
      {/* Categories */}
      <div className="flex gap-2 overflow-x-auto pb-4 mb-2 scrollbar-hide">
        {CATEGORIES.map((cat, i) =>
        <button
          key={i}
          className={`px-3 py-1.5 rounded-lg text-sm font-medium whitespace-nowrap transition-colors ${i === 0 ? 'bg-[#0F0F0F] text-white' : 'bg-gray-100 text-[#0F0F0F] hover:bg-gray-200'}`}>

            {cat}
          </button>
        )}
      </div>

      {/* Video List */}
      <div className="space-y-3">
        {VIDEOS.map((video) =>
        <div key={video.id} className="flex gap-2 group cursor-pointer">
            <div className="relative w-[168px] h-[94px] flex-shrink-0 rounded-lg overflow-hidden">
              <img
              src={video.thumbnail}
              alt={video.title}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />

              <div className="absolute bottom-1 right-1 bg-black/80 text-white text-xs font-medium px-1 rounded">
                {video.duration}
              </div>
            </div>

            <div className="flex-1 min-w-0 pr-6 relative">
              <h4 className="font-bold text-[#0F0F0F] text-sm line-clamp-2 leading-tight mb-1 group-hover:text-[#3B82F6] transition-colors">
                {video.title}
              </h4>
              <div className="text-xs text-[#606060]">
                <div className="flex items-center gap-1 mb-0.5">
                  <span>{video.channel}</span>
                  {video.channel === 'Madly May' &&
                <CheckCircle2 className="w-3 h-3 text-[#3B82F6] fill-current" />
                }
                </div>
                <div className="flex items-center">
                  <span>{video.views}</span>
                  <span className="mx-1">•</span>
                  <span>{video.time}</span>
                </div>
              </div>

              <button className="absolute top-0 right-0 opacity-0 group-hover:opacity-100 p-1 hover:bg-gray-100 rounded-full transition-all">
                <MoreVertical className="w-4 h-4 text-[#0F0F0F]" />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>);

}