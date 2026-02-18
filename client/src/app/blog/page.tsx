import BlogCard from '@/components/BlogCard';
import { serverFetch } from '@/lib/server-fetch';

async function getBlogPosts() {
    const data = await serverFetch('/api/blog/');
    return Array.isArray(data) ? data : [];
}

export default async function BlogPage() {
    const posts = await getBlogPosts();

    return (
        <div className="bg-gray-50 min-h-screen py-12">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <h1 className="text-3xl font-extrabold text-gray-900 mb-8 sm:text-4xl text-center">
                    Real Estate Blog
                </h1>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {posts.map((post: any) => (
                        <BlogCard key={post.id} post={post} />
                    ))}
                </div>
            </div>
        </div>
    );
}
