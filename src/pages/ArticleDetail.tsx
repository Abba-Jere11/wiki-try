import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { Calendar, User, ArrowLeft, Tag } from "lucide-react";
import { Button } from "@/components/ui/button";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";
import { WikiLinkParser } from "@/components/wiki/WikiLinkParser";

interface Article {
  id: string;
  title: string;
  content: string;
  excerpt?: string;
  author: string;
  published_date: string;
  category: string;
  slug: string;
  featured?: boolean;
  image?: string;
}

export const ArticleDetail = () => {
  const { slug } = useParams();
  const [article, setArticle] = useState<Article | null>(null);
  const [relatedArticles, setRelatedArticles] = useState<Article[]>([]);
  const [loading, setLoading] = useState(true);
  const { toast } = useToast();

  useEffect(() => {
    if (slug) {
      fetchArticleData();
    }
  }, [slug]);

  const fetchArticleData = async () => {
    try {
      const { data: articleData, error: articleError } = await supabase
        .from("articles")
        .select("*")
        .eq("slug", slug)
        .maybeSingle();

      if (articleError) throw articleError;
      if (!articleData) {
        setArticle(null);
        setLoading(false);
        return;
      }
      setArticle(articleData);

      const { data: relatedData, error: relatedError } = await supabase
        .from("articles")
        .select("*")
        .eq("category", articleData.category)
        .neq("id", articleData.id)
        .order("published_date", { ascending: false })
        .limit(3);

      if (relatedError) throw relatedError;
      setRelatedArticles(relatedData || []);
    } catch {
      toast({
        title: "Error",
        description: "Failed to load article data",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="max-w-4xl mx-auto space-y-6">
        <div className="animate-pulse space-y-6">
          <div className="h-24 bg-muted/30 rounded-lg"></div>
          <div className="h-48 bg-muted/30 rounded-lg"></div>
          <div className="h-24 bg-muted/30 rounded-lg"></div>
        </div>
      </div>
    );
  }

  if (!article) {
    return (
      <div className="max-w-4xl mx-auto text-center py-10">
        <h1 className="text-lg sm:text-xl font-bold text-foreground mb-3">
          Article Not Found
        </h1>
        <p className="text-sm sm:text-base text-muted-foreground mb-4">
          The requested article could not be found.
        </p>
        <Button asChild>
          <Link to="/articles">← Back to Articles</Link>
        </Button>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto space-y-6 p-4 sm:p-5 text-[0.9rem] leading-relaxed">
      {/* Breadcrumb */}
      <nav className="flex flex-wrap items-center space-x-2 text-xs text-muted-foreground">
        <Link to="/articles" className="wiki-link">
          News & Articles
        </Link>
        <span>/</span>
        <span className="text-foreground">{article.title}</span>
      </nav>

      {/* Article Header */}
      <header className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
          <div className="space-y-3 flex-1">
            <div className="flex flex-wrap items-center gap-3 text-xs text-muted-foreground">
              <div className="flex items-center space-x-1">
                <Calendar className="w-3.5 h-3.5" />
                <time>
                  {new Date(article.published_date).toLocaleDateString("en-US", {
                    year: "numeric",
                    month: "short",
                    day: "numeric",
                  })}
                </time>
              </div>
              <div className="flex items-center space-x-1">
                <User className="w-3.5 h-3.5" />
                <span>{article.author}</span>
              </div>
              <div className="flex items-center space-x-1">
                <Tag className="w-3.5 h-3.5" />
                <span className="capitalize bg-primary/10 text-primary px-2 py-0.5 rounded-md text-xs">
                  {article.category}
                </span>
              </div>
              {article.featured && (
                <span className="bg-yellow-100 text-yellow-800 px-2 py-0.5 rounded-md text-[10px] font-medium">
                  Featured
                </span>
              )}
            </div>

            <h1 className="text-xl sm:text-2xl font-bold text-foreground leading-snug">
              {article.title}
            </h1>

            {article.excerpt && (
              <p className="text-sm sm:text-base text-muted-foreground leading-relaxed border-l-4 border-primary pl-3 italic">
                {article.excerpt}
              </p>
            )}
          </div>

          <Button asChild variant="outline" size="sm" className="self-start sm:self-auto">
            <Link to="/articles" className="flex items-center space-x-1">
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back</span>
            </Link>
          </Button>
        </div>
      </header>

      {/* Article Image */}
      {article.image && (
        <div className="w-full max-w-2xl mx-auto">
          <img
            src={article.image}
            alt={article.title}
            className="w-auto h-48 sm:h-72 md:h-96 object-cover rounded-lg border border-border"
          />
        </div>
      )}

      {/* Content */}
      <article className="article-content prose prose-slate prose-sm sm:prose-base max-w-none">
        <div className="space-y-3">
          {article.content
            ? article.content.split("\n\n").map((paragraph, index) => (
                <p key={index}>
                  <WikiLinkParser text={paragraph} />
                </p>
              ))
            : "No content available for this article."}
        </div>
      </article>

      {/* Footer */}
      <footer className="border-t border-border pt-6 space-y-5">
        <div className="bg-muted/30 rounded-lg p-4 space-y-2">
          <h3 className="text-sm sm:text-base font-semibold text-foreground">
            About the Author
          </h3>
          <div className="flex items-center space-x-2 text-xs text-muted-foreground">
            <User className="w-4 h-4" />
            <span className="font-medium">{article.author}</span>
          </div>
          <p className="text-xs text-muted-foreground">
            Published on{" "}
            {new Date(article.published_date).toLocaleDateString("en-US", {
              year: "numeric",
              month: "long",
              day: "numeric",
            })}{" "}
            in the {article.category} category.
          </p>
        </div>

        <div className="space-y-3">
          <h3 className="text-sm sm:text-base font-semibold text-foreground">
            Related Articles
          </h3>
          <div className="space-y-2">
            {relatedArticles.map((relatedArticle) => (
              <Link
                key={relatedArticle.id}
                to={`/articles/${relatedArticle.slug}`}
                className="block p-2 bg-muted/20 rounded-lg hover:bg-muted/30 transition-colors"
              >
                <div className="text-sm font-medium text-foreground">
                  {relatedArticle.title}
                </div>
                <div className="text-xs text-muted-foreground mt-1">
                  {new Date(relatedArticle.published_date).toLocaleDateString()} •{" "}
                  {relatedArticle.author}
                </div>
              </Link>
            ))}
          </div>
          {relatedArticles.length === 0 && (
            <p className="text-xs text-muted-foreground">
              No related articles found.
            </p>
          )}
        </div>

        <div className="flex flex-col sm:flex-row justify-between items-center gap-3 pt-3">
          <Link
            to="/articles"
            className="text-primary hover:text-primary-dark font-medium transition-colors text-xs sm:text-sm"
          >
            ← Browse All Articles
          </Link>
          <Link
            to="/"
            className="text-primary hover:text-primary-dark font-medium transition-colors text-xs sm:text-sm"
          >
            Back to Home →
          </Link>
        </div>
      </footer>
    </div>
  );
};
