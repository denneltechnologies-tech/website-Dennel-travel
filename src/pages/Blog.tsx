import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import SEO from '@/components/SEO';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { ArrowLeft, Calendar } from 'lucide-react';
import { apiFetch } from '@/lib/api';

interface Post {
  id: number;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  cover_image?: string;
  category: string;
  created_at: string;
}

const Blog = () => {
  const { slug } = useParams<{ slug?: string }>();
  const [posts, setPosts] = useState<Post[]>([]);
  const [post, setPost] = useState<Post | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    if (slug) {
      apiFetch<Post>(`/api/posts/${encodeURIComponent(slug)}`)
        .then(setPost)
        .catch(() => setPost(null))
        .finally(() => setLoading(false));
    } else {
      apiFetch<Post[]>('/api/posts')
        .then(setPosts)
        .catch(() => setPosts([]))
        .finally(() => setLoading(false));
    }
  }, [slug]);

  if (slug) {
    return (
      <div className="min-h-screen bg-gray-50">
        <SEO
          title={post ? `${post.title} - Denel Travel` : 'Travel Guide'}
          description={post?.excerpt}
          image={post?.cover_image}
          url={post ? `https://denneltravelandtour.com/blog/${post.slug}` : 'https://denneltravelandtour.com/blog'}
          type="article"
          jsonLd={
            post
              ? {
                  '@context': 'https://schema.org',
                  '@type': 'Article',
                  headline: post.title,
                  description: post.excerpt,
                  image: post.cover_image,
                  datePublished: post.created_at,
                  author: { '@type': 'Organization', name: 'Denel Travel and Tour' },
                }
              : undefined
          }
        />
        <Navigation />
        <div className="pt-24 pb-16 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <Button variant="ghost" asChild>
            <Link to="/blog"><ArrowLeft className="h-4 w-4 mr-2" /> All Travel Guides</Link>
          </Button>
          {loading ? (
            <p className="text-muted-foreground">Loading article...</p>
          ) : !post ? (
            <p className="text-muted-foreground">Article not found.</p>
          ) : (
            <article className="bg-white rounded-xl shadow-md overflow-hidden">
              {post.cover_image && (
                <img src={post.cover_image} alt={post.title} className="w-full h-72 object-cover" />
              )}
              <div className="p-6 sm:p-10 space-y-4">
                <div className="flex items-center gap-3">
                  <Badge>{post.category}</Badge>
                  <span className="text-xs text-muted-foreground flex items-center gap-1">
                    <Calendar className="h-3 w-3" /> {new Date(post.created_at).toLocaleDateString()}
                  </span>
                </div>
                <h1 className="text-3xl font-bold text-gray-900">{post.title}</h1>
                <div className="prose max-w-none text-gray-700 whitespace-pre-line leading-relaxed pt-2">
                  {post.content}
                </div>
              </div>
            </article>
          )}
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <SEO title="Travel Guides & Visa Tips - Denel Travel and Tour" />
      <Navigation />
      <div className="pt-24 pb-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Travel Guides &amp; Visa Tips</h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Practical checklists, destination insights, and updates for your next journey
          </p>
        </div>

        {loading ? (
          <p className="text-center text-muted-foreground">Loading guides...</p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {posts.map((p) => (
              <Card key={p.id} className="overflow-hidden hover:shadow-lg transition-shadow flex flex-col">
                {p.cover_image && (
                  <img src={p.cover_image} alt={p.title} className="h-48 w-full object-cover" />
                )}
                <CardHeader>
                  <div className="mb-2"><Badge variant="secondary">{p.category}</Badge></div>
                  <CardTitle className="text-xl">{p.title}</CardTitle>
                </CardHeader>
                <CardContent className="flex-1 flex flex-col justify-between space-y-4">
                  <p className="text-sm text-muted-foreground">{p.excerpt}</p>
                  <Button asChild variant="outline" className="w-full">
                    <Link to={`/blog/${p.slug}`}>Read Guide</Link>
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>
      <Footer />
    </div>
  );
};

export default Blog;
