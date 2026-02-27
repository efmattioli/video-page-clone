import React, { useState } from 'react';
export function VideoDescription() {
  const [isExpanded, setIsExpanded] = useState(false);
  return (
    <div
      className={`mt-4 bg-[#F9F9F9] rounded-xl p-4 text-sm cursor-pointer hover:bg-gray-100 transition-colors ${isExpanded ? '' : 'h-[100px] overflow-hidden relative'}`}
      onClick={() => setIsExpanded(!isExpanded)}>

      <div className="flex gap-3 font-bold text-[#0F0F0F] mb-2">
        <span>845K views</span>
        <span>•</span>
        <span>2 weeks ago</span>
        <span>•</span>
        <span className="text-[#3B82F6]">
          #fabriccare #fashion #cleaninghacks
        </span>
      </div>

      <div className="text-[#0F0F0F] space-y-4">
        <p>
          In this video, I'll show you my professional method for cleaning
          delicate white dresses without damaging the fabric. We'll cover stain
          removal, proper soaking techniques, and the best natural detergents to
          use.
        </p>

        <p>
          Whether it's silk, cotton, or linen, keeping your whites bright is
          easier than you think. I've been using this method for years in my
          studio and it never fails!
        </p>

        {isExpanded &&
        <>
            <div className="py-2">
              <h4 className="font-bold mb-1">Products Used:</h4>
              <ul className="list-disc pl-5 space-y-1 text-[#606060]">
                <li>Natural Enzyme Cleaner</li>
                <li>White Vinegar</li>
                <li>Soft Bristle Brush</li>
                <li>Microfiber Towels</li>
              </ul>
            </div>

            <div className="py-2">
              <h4 className="font-bold mb-1">Timestamps:</h4>
              <ul className="space-y-1 text-[#3B82F6]">
                <li>0:00 - Intro</li>
                <li>1:24 - Identifying the Fabric</li>
                <li>3:45 - Pre-treating Stains</li>
                <li>6:12 - The Soaking Process</li>
                <li>8:30 - Drying Tips</li>
                <li>10:15 - Final Results</li>
              </ul>
            </div>

            <p className="text-[#606060] italic">
              Disclaimer: Always test a small hidden area of your garment before
              applying any cleaning solution.
            </p>
          </>
        }
      </div>

      {!isExpanded &&
      <button className="absolute bottom-1 right-4 font-bold text-[#0F0F0F] bg-[#F9F9F9] pl-2 pt-1">
          ...more
        </button>
      }

      {isExpanded &&
      <button className="mt-4 font-bold text-[#0F0F0F] block">
          Show less
        </button>
      }
    </div>);

}