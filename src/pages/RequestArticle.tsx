import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { Checkbox } from '@/components/ui/checkbox';
import { useToast } from '@/hooks/use-toast';
import { supabase } from '@/integrations/supabase/client';
import { ArrowLeft } from 'lucide-react';
import { RichTextEditor } from '@/components/wiki/RichTextEditor';

export default function RequestArticle() {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    title: '',
    content: '',
    author: '',
    category: 'news',
    excerpt: '',
    featured: false,
    published_date: new Date().toISOString().split('T')[0],
    requested_by_email: ''
  });

  const generateSlug = (title: string): string => {
    return title
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '');
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.title || !formData.content || !formData.author || !formData.requested_by_email) {
      toast({
        title: "Missing required fields",
        description: "Please fill in all required fields including your email",
        variant: "destructive",
      });
      return;
    }

    try {
      setLoading(true);

      const slug = generateSlug(formData.title);

      const { error } = await supabase
        .from('pending_article_requests')
        .insert([{
          ...formData,
          slug
        }]);

      if (error) throw error;

      toast({
        title: "Article request submitted!",
        description: "Your article has been submitted for admin approval.",
      });

      navigate('/');
    } catch (error) {
      console.error('Error submitting request:', error);
      toast({
        title: "Error",
        description: "Failed to submit article request. Please try again.",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container mx-auto py-8 px-4">
      <div className="max-w-2xl mx-auto">
        <div className="mb-6">
          <Button 
            variant="ghost" 
            onClick={() => navigate('/')}
            className="mb-4"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Home
          </Button>
          
          <Card>
            <CardHeader>
              <CardTitle>Request to Add an Article</CardTitle>
              <CardDescription>
                Submit your article for review. An admin will review and approve your submission.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="title">Article Title *</Label>
                  <Input
                    id="title"
                    value={formData.title}
                    onChange={(e) => setFormData(prev => ({...prev, title: e.target.value}))}
                    placeholder="Enter article title"
                    required
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="author">Author Name *</Label>
                    <Input
                      id="author"
                      value={formData.author}
                      onChange={(e) => setFormData(prev => ({...prev, author: e.target.value}))}
                      placeholder="Your name"
                      required
                    />
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="requested_by_email">Your Email *</Label>
                    <Input
                      id="requested_by_email"
                      type="email"
                      value={formData.requested_by_email}
                      onChange={(e) => setFormData(prev => ({...prev, requested_by_email: e.target.value}))}
                      placeholder="your.email@example.com"
                      required
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="category">Category</Label>
                    <Select 
                      value={formData.category} 
                      onValueChange={(value) => setFormData(prev => ({...prev, category: value}))}
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="news">News</SelectItem>
                        <SelectItem value="announcement">Announcement</SelectItem>
                        <SelectItem value="blog">Blog</SelectItem>
                        <SelectItem value="tutorial">Tutorial</SelectItem>
                        <SelectItem value="update">Update</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="published_date">Published Date</Label>
                    <Input
                      id="published_date"
                      type="date"
                      value={formData.published_date}
                      onChange={(e) => setFormData(prev => ({...prev, published_date: e.target.value}))}
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="excerpt">Article Excerpt</Label>
                  <Textarea
                    id="excerpt"
                    placeholder="Brief summary of the article..."
                    value={formData.excerpt}
                    onChange={(e) => setFormData(prev => ({...prev, excerpt: e.target.value}))}
                    rows={3}
                  />
                </div>

                 <div className="space-y-2">
                              <Label htmlFor="content">Article Content *</Label>
                              <RichTextEditor
                                value={formData.content}
                                onChange={(val) => setFormData({ ...formData, content: val })}
                                placeholder={`Write your article content here. You can use markdown formatting:
                
                ## Main Headings
                ### Subheadings
                
                For bullet points:
                - Point 1
                - Point 2
                - Point 3
                
                Write engaging, informative content that provides value to your readers.`} />
                              
                            </div>

                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="featured"
                    checked={formData.featured}
                    onCheckedChange={(checked) => setFormData(prev => ({...prev, featured: checked as boolean}))}
                  />
                  <Label htmlFor="featured">Request as Featured Article</Label>
                </div>

                <div className="flex gap-4 pt-4">
                  <Button 
                    type="button" 
                    variant="outline" 
                    onClick={() => navigate('/')}
                    className="flex-1"
                  >
                    Cancel
                  </Button>
                  <Button 
                    type="submit" 
                    disabled={loading}
                    className="flex-1"
                  >
                    {loading ? 'Submitting Request...' : 'Submit Article Request'}
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}