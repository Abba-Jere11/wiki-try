import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FileText, Calendar, User, Filter, Plus } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from '@/hooks/useAuth';
import { useToast } from '@/hooks/use-toast';

interface Article {
  id: string;
  title: string;
  content: string;
  author: string;
  published_date: string;
  category: string;
  slug: string;
  excerpt?: string;
  featured: boolean;
}

export const Articles = () => {
  const [articles, setArticles] = useState<Article[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const { user } = useAuth();
  const { toast } = useToast();
  
  const categories = ['all', 'news', 'announcement', 'event', 'feature'];

  useEffect(() => {
    fetchArticles();
  }, []);

  const fetchArticles = async () => {
    try {
      const { data, error } = await supabase
        .from('articles')
        .select('*')
        .order('published_date', { ascending: false });

      if (error) throw error;
      setArticles(data || []);
    } catch (error: any) {
      toast({
        title: "Error",
        description: "Failed to load articles",
        variant: "destructive"
      });
    } finally {
      setLoading(false);
    }
  };

  const filteredArticles = selectedCategory === 'all' 
    ? articles 
    : articles.filter(article => article.category === selectedCategory);

  if (loading) {
    return (
      <div className="max-w-6xl mx-auto space-y-8">
        <div className="animate-pulse space-y-8">
          <div className="h-32 bg-muted/30 rounded-lg"></div>
          <div className="space-y-4">
            {[1, 2, 3].map(i => (
              <div key={i} className="h-48 bg-muted/30 rounded-lg"></div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto space-y-8">
      {/* Page Header */}
      <section className="space-y-4">
        <div className="flex justify-between items-center">
          <h1 className="text-3xl md:text-4xl font-bold text-foreground">
            News & Articles
          </h1>
          {user && (
            <Link to="/admin/add-article">
              <Button className="flex items-center space-x-2">
                <Plus className="w-4 h-4" />
                <span>Add Article</span>
              </Button>
            </Link>
          )}
        </div>
        <p className="text-lg text-muted-foreground max-w-3xl">
          Stay informed with the latest developments, announcements, and insights 
          from across our organization. Discover stories of innovation, achievements, 
          and important updates that shape our collective journey.
        </p>
      </section>

      {articles.length === 0 ? (
        <div className="text-center py-12 text-muted-foreground">
          <FileText className="w-12 h-12 mx-auto mb-4 opacity-50" />
          <p className="text-lg mb-2">No articles found</p>
          {user && (
            <Link to="/admin/add-article">
              <Button variant="outline">Add First Article</Button>
            </Link>
          )}
        </div>
      ) : (
        <>
          {/* Category Filter */}
          <section className="space-y-4">
            <div className="flex items-center space-x-2">
              <Filter className="w-5 h-5 text-muted-foreground" />
              <span className="font-medium text-foreground">Filter by Category:</span>
            </div>
            <div className="flex flex-wrap gap-2">
              {categories.map((category) => (
                <Button
                  key={category}
                  variant={selectedCategory === category ? "default" : "outline"}
                  size="sm"
                  onClick={() => setSelectedCategory(category)}
                  className="capitalize"
                >
                  {category === 'all' ? 'All Articles' : category}
                </Button>
              ))}
            </div>
          </section>

          {/* Article Statistics */}
          <section className="bg-muted/30 rounded-lg p-6">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 text-center">
              <div className="space-y-1">
                <div className="text-2xl font-bold text-primary">{articles.length}</div>
                <div className="text-sm text-muted-foreground">Total Articles</div>
              </div>
              <div className="space-y-1">
                <div className="text-2xl font-bold text-primary">
                  {articles.filter(a => a.category === 'news').length}
                </div>
                <div className="text-sm text-muted-foreground">News Stories</div>
              </div>
              <div className="space-y-1">
                <div className="text-2xl font-bold text-primary">
                  {articles.filter(a => a.category === 'announcement').length}
                </div>
                <div className="text-sm text-muted-foreground">Announcements</div>
              </div>
              <div className="space-y-1">
                <div className="text-2xl font-bold text-primary">
                  {articles.filter(a => a.featured).length}
                </div>
                <div className="text-sm text-muted-foreground">Featured</div>
              </div>
            </div>
          </section>

          {/* Articles List */}
          <section className="space-y-8">
            {filteredArticles.length > 0 ? (
              filteredArticles.map((article) => (
                <article key={article.id} className="border-b border-border pb-8 last:border-b-0">
                  <div className="space-y-4">
                    {/* Article Header */}
                    <div className="space-y-2">
                      <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                        <div className="flex items-center space-x-1">
                          <Calendar className="w-4 h-4" />
                          <time>
                            {new Date(article.published_date).toLocaleDateString('en-US', {
                              year: 'numeric',
                              month: 'long',
                              day: 'numeric'
                            })}
                          </time>
                        </div>
                        <span className="capitalize bg-primary/10 text-primary px-2 py-1 rounded-md">
                          {article.category}
                        </span>
                        {article.featured && (
                          <span className="bg-yellow-100 text-yellow-800 px-2 py-1 rounded-md text-xs font-medium">
                            Featured
                          </span>
                        )}
                      </div>
                      
                      <h2 className="text-2xl font-semibold text-foreground">
                        <Link 
                          to={`/articles/${article.slug}`}
                          className="wiki-link hover:text-primary-dark flex items-center space-x-2"
                        >
                          <FileText className="w-6 h-6" />
                          <span>{article.title}</span>
                        </Link>
                      </h2>
                      
                      <div className="flex items-center space-x-1 text-sm text-muted-foreground">
                        <User className="w-4 h-4" />
                        <span>By {article.author}</span>
                      </div>
                    </div>

                    {/* Article Excerpt */}
                    <div className="prose prose-slate max-w-none">
                      <p className="text-muted-foreground leading-relaxed text-lg">
                        {article.excerpt || article.content.substring(0, 200) + '...'}
                      </p>
                    </div>

                    {/* Read More Link */}
                    <div className="pt-2">
                      <Link 
                        to={`/articles/${article.slug}`}
                        className="text-primary hover:text-primary-dark font-medium transition-colors"
                      >
                        Read full article →
                      </Link>
                    </div>
                  </div>
                </article>
              ))
            ) : (
              <div className="text-center py-12 text-muted-foreground">
                <FileText className="w-12 h-12 mx-auto mb-4 opacity-50" />
                <p>No articles found in the selected category.</p>
              </div>
            )}
          </section>
        </>
      )}
    </div>
  );
};