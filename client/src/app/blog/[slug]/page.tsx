import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getFullImageUrl } from '@/lib/utils';
import { serverFetch } from '@/lib/server-fetch';

async function getBlogPost(slug: string) {
    return serverFetch(`/api/blog/${slug}/`);
}

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
    const { slug } = await params;
    const post = await getBlogPost(slug);

    if (!post) {
        notFound();
    }

    return (
        <div className="bg-white min-h-screen py-12">
            <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                <Link href="/blog" className="text-blue-600 hover:text-blue-700 font-bold mb-8 block">
                    &larr; Back to Blog
                </Link>
                <h1 className="text-4xl font-extrabold text-gray-900 mb-4">{post.title}</h1>
                <div className="flex items-center text-gray-500 text-sm mb-8">
                    <span>By {post.author}</span>
                    <span className="mx-2">&bull;</span>
                    <span>{new Date(post.date_created).toLocaleDateString()}</span>
                </div>

                <div className="relative h-[400px] w-full mb-8 rounded-xl overflow-hidden shadow-lg">
                    <Image
                        src={getFullImageUrl(post.thumbnail)}
                        alt={post.title}
                        fill
                        className="object-cover"
                        priority
                    />
                </div>

                <div className="prose prose-lg max-w-none text-gray-700 leading-relaxed whitespace-pre-line">
                    {post.content}
                </div>
            </article>
        </div>
    );
}
