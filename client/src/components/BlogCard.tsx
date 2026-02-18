'use client';

import React from 'react';
import Link from 'next/link';
import { BlogPost } from '@/types';

interface BlogCardProps {
    post: BlogPost;
}

const BlogCard: React.FC<BlogCardProps> = ({ post }) => {
    return (
        <div className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden flex flex-col group border border-gray-100 h-full">
            <div className="relative h-56 overflow-hidden">
                <img
                    src={post.thumbnail || '/images/blog-placeholder.jpg'}
                    alt={post.title}
                    className="w-full h-full object-cover transform transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                    <span className="text-white font-medium text-sm">Read more →</span>
                </div>
            </div>

            <div className="p-6 flex-grow flex flex-col">
                <div className="flex items-center text-xs text-gray-400 mb-3 space-x-3">
                    <span className="bg-blue-50 text-blue-600 px-2 py-1 rounded-md font-semibold">Real Estate</span>
                    <span>{new Date(post.date_created).toLocaleDateString()}</span>
                </div>

                <h3 className="text-xl font-bold text-gray-900 mb-3 line-clamp-2 leading-tight group-hover:text-blue-600 transition-colors">
                    {post.title}
                </h3>

                <p className="text-gray-500 text-sm mb-6 line-clamp-3 leading-relaxed flex-grow">
                    {post.content.replace(/<[^>]*>?/gm, '').substring(0, 150)}...
                </p>

                <div className="flex items-center justify-between mt-auto">
                    <div className="flex items-center space-x-2">
                        <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center text-blue-700 text-xs font-bold">
                            {post.author.charAt(0)}
                        </div>
                        <span className="text-xs font-medium text-gray-600 italic">By {post.author}</span>
                    </div>

                    <Link
                        href={`/blog/${post.slug}`}
                        className="text-blue-600 text-sm font-bold hover:text-blue-800 transition-colors focus:outline-none"
                    >
                        View Post
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default BlogCard;
