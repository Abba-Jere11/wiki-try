import { useState, useCallback } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { useToast } from '@/hooks/use-toast';

export interface SearchResult {
  id: string;
  title: string;
  description: string;
  type: 'department' | 'employee' | 'article' | 'leader' ;
  slug: string;
  metadata?: Record<string, any>;
}

export const useSearch = () => {
  const [results, setResults] = useState<SearchResult[]>([]);
  const [loading, setLoading] = useState(false);
  const { toast } = useToast();

  const search = useCallback(async (query: string) => {
    if (!query.trim()) {
      setResults([]);
      return;
    }

    setLoading(true);
    try {
      const searchTerm = `%${query.toLowerCase()}%`;

      // Search departments
      const { data: departments, error: deptError } = await supabase
        .from('departments')
        .select('id, name, description, slug, head, location')
        .or(`name.ilike.${searchTerm},description.ilike.${searchTerm},head.ilike.${searchTerm}`);

      // Search employees
      const { data: employees, error: empError } = await supabase
        .from('employees')
        .select('id, name, role, department, slug, bio, email')
        .or(`name.ilike.${searchTerm},role.ilike.${searchTerm},department.ilike.${searchTerm},bio.ilike.${searchTerm}`);

      // Search articles
      const { data: articles, error: artError } = await supabase
        .from('articles')
        .select('id, title, content, excerpt, slug, author, category')
        .or(`title.ilike.${searchTerm},content.ilike.${searchTerm},excerpt.ilike.${searchTerm},author.ilike.${searchTerm}`);

      // Search leaders
      const { data: leaders, error: leadersError } = await supabase
        .from('leaders')
        .select('id, name, title, bio, slug, email')
        .or(`name.ilike.${searchTerm},title.ilike.${searchTerm},bio.ilike.${searchTerm}`);

      if (deptError) throw deptError;
      if (empError) throw empError;
      if (artError) throw artError;
      if (leadersError) throw leadersError;

      const searchResults: SearchResult[] = [];

      // Process departments
      if (departments) {
        departments.forEach(dept => {
          searchResults.push({
            id: dept.id,
            title: dept.name,
            description: dept.description || '',
            type: 'department',
            slug: dept.slug,
            metadata: { head: dept.head, location: dept.location }
          });
        });
      }

      // Process employees
      if (employees) {
        employees.forEach(emp => {
          searchResults.push({
            id: emp.id,
            title: emp.name,
            description: emp.bio || `${emp.role} in ${emp.department}`,
            type: 'employee',
            slug: emp.slug,
            metadata: { role: emp.role, department: emp.department, email: emp.email }
          });
        });
      }

      // Process articles
      if (articles) {
        articles.forEach(art => {
          searchResults.push({
            id: art.id,
            title: art.title,
            description: art.excerpt || art.content.substring(0, 150) + '...',
            type: 'article',
            slug: art.slug,
            metadata: { author: art.author, category: art.category }
          });
        });
      }

      // Process leaders
      if (leaders) {
        leaders.forEach(leader => {
          searchResults.push({
            id: leader.id,
            title: leader.name,
            description: leader.bio || `${leader.title} - Executive Leadership`,
            type: 'leader' as const,
            slug: leader.slug,
            metadata: { title: leader.title, email: leader.email }
          });
        });
      }

      setResults(searchResults);
    } catch (error: any) {
      toast({
        title: "Search Error",
        description: error.message,
        variant: "destructive"
      });
    } finally {
      setLoading(false);
    }
  }, [toast]);

  return { search, results, loading };
};