import React from 'react';
import { Filter, ThumbsUp, ThumbsDown } from 'lucide-react';
const COMMENTS = [
{
  id: 1,
  user: 'Sarah Jenkins',
  avatar:
  'https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&q=80',
  time: '2 days ago',
  text: 'This saved my favorite summer dress! I was so scared to use bleach, but your vinegar method worked like a charm. Thank you so much!',
  likes: 245,
  replies: 12
},
{
  id: 2,
  user: 'FashionForward',
  avatar:
  'https://images.unsplash.com/photo-1534528741775-53994a69daeb?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&q=80',
  time: '5 days ago',
  text: "The tip about cold water vs hot water is a game changer. I've been doing it wrong for years. Love the aesthetic of your videos btw!",
  likes: 89,
  replies: 3
},
{
  id: 3,
  user: 'CleanFreak_99',
  avatar:
  'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&q=80',
  time: '1 week ago',
  text: "Can you do a video on removing red wine stains? That's my biggest nightmare.",
  likes: 456,
  replies: 45
},
{
  id: 4,
  user: 'MinimalistHome',
  avatar:
  'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&q=80',
  time: '2 weeks ago',
  text: 'Your voice is so calming. I could watch these cleaning tutorials all day.',
  likes: 120,
  replies: 0
},
{
  id: 5,
  user: 'TextileExpert',
  avatar:
  'https://images.unsplash.com/photo-1527980965255-d3b416303d12?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&q=80',
  time: '3 weeks ago',
  text: 'As a dry cleaner, I approve this message! Very accurate advice regarding silk fibers.',
  likes: 1200,
  replies: 8
}];

export function CommentsSection() {
  return (
    <div className="mt-6">
      <div className="flex items-center gap-8 mb-6">
        <h3 className="text-xl font-bold text-[#0F0F0F] font-heading">
          482 Comments
        </h3>
        <button className="flex items-center gap-2 text-[#0F0F0F] font-medium text-sm">
          <Filter className="w-5 h-5" />
          Sort by
        </button>
      </div>

      <div className="flex gap-4 mb-8">
        <div className="w-10 h-10 rounded-full bg-[#3B82F6] text-white flex items-center justify-center font-bold text-lg flex-shrink-0">
          Y
        </div>
        <div className="flex-1">
          <input
            type="text"
            placeholder="Add a comment..."
            className="w-full border-b border-gray-200 py-2 focus:outline-none focus:border-[#0F0F0F] transition-colors bg-transparent" />

        </div>
      </div>

      <div className="space-y-6">
        {COMMENTS.map((comment) =>
        <div key={comment.id} className="flex gap-4">
            <img
            src={comment.avatar}
            alt={comment.user}
            className="w-10 h-10 rounded-full object-cover flex-shrink-0" />

            <div className="flex-1">
              <div className="flex items-center gap-2 mb-1">
                <span className="font-bold text-[#0F0F0F] text-sm">
                  {comment.user}
                </span>
                <span className="text-xs text-[#606060]">{comment.time}</span>
              </div>
              <p className="text-[#0F0F0F] text-sm mb-2 leading-relaxed">
                {comment.text}
              </p>
              <div className="flex items-center gap-4">
                <button className="flex items-center gap-1.5 text-[#0F0F0F] hover:bg-gray-100 p-1.5 -ml-1.5 rounded-full transition-colors">
                  <ThumbsUp className="w-4 h-4" />
                  <span className="text-xs text-[#606060]">
                    {comment.likes}
                  </span>
                </button>
                <button className="flex items-center gap-1 text-[#0F0F0F] hover:bg-gray-100 p-1.5 rounded-full transition-colors">
                  <ThumbsDown className="w-4 h-4" />
                </button>
                <button className="text-xs font-medium text-[#0F0F0F] hover:bg-gray-100 px-3 py-1.5 rounded-full transition-colors">
                  Reply
                </button>
              </div>
              {comment.replies > 0 &&
            <button className="mt-2 text-sm font-medium text-[#3B82F6] hover:bg-[#3B82F6]/10 px-3 py-1.5 rounded-full w-fit transition-colors">
                  {comment.replies} replies
                </button>
            }
            </div>
          </div>
        )}
      </div>
    </div>);

}