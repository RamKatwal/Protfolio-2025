'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { BlogPost } from '../../../types';

interface WritingFeedProps {
  posts: BlogPost[];
}

const WritingFeed: React.FC<WritingFeedProps> = ({ posts }) => {
  const pathname = usePathname();

  return (
    <div className="flex flex-col h-full border-r border-separator bg-background">
      {/* Header Section */}
      {/* <div className="sticky top-0 z-10 bg-background/90 backdrop-blur-sm px-6 py-5 flex items-center justify-between border-b border-separator">
        <h2 className="text-sm font-bold text-foreground">Writing</h2>
        <button className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full border border-separator text-[11px] font-medium text-muted-foreground hover:border-separator hover:text-foreground transition-colors">
          <Rss size={12} strokeWidth={2.5} />
          RSS feed
        </button>
      </div> */}

      {/* List Section */}
      <div className="flex-1 overflow-y-auto no-scrollbar p-3 space-y-1">
        {posts.map((post) => {
          const postSlug = post.slug || post.id;
          const postPath = `/writing/${postSlug}`;
          const isActive = pathname === postPath;

          return (
            <Link
              key={post.id}
              href={postPath}
              className={`
                block group relative p-4 rounded-xl cursor-pointer transition-all duration-200 ease-in-out
                ${isActive ? 'bg-muted text-foreground shadow-lg' : 'hover:bg-muted text-foreground bg-transparent'}
              `}
            >
              <h3 className={`text-[15px] font-semibold leading-snug mb-2 ${isActive ? 'text-white' : 'text-foreground'}`}>
                {post.title}
              </h3>
              
              <div className="flex items-center gap-2 text-[13px]">
                <span className={isActive ? 'text-muted-foreground' : 'text-muted-foreground'}>
                  {post.date}
                </span>
                <span className={isActive ? 'text-muted-foreground' : 'text-muted-foreground'}>•</span>
                <span className={isActive ? 'text-muted-foreground' : 'text-muted-foreground'}>
                  {post.views}
                </span>
              </div>

              {/* Active state indicator */}
              {isActive && (
                <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-8 rounded-r-full bg-background/10 hidden" />
              )}
            </Link>
          );
        })}
      </div>
    </div>
  );
};

export default WritingFeed;
