import { useState, useEffect } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Bell, User, FileText, Clock } from 'lucide-react';
import { Link } from 'react-router-dom';

interface PendingCounts {
  employees: number;
  articles: number;
  entities: number;
  partners: number;
  projects: number;
}

interface PendingRequest {
  id: string;
  type: 'employee' | 'article' | 'entity' | 'partner' | 'project';
  title: string;
  subtitle: string;
  created_at: string;
}

export function AdminNotifications() {
  const [pendingCounts, setPendingCounts] = useState<PendingCounts>({ 
    employees: 0, 
    articles: 0, 
    entities: 0, 
    partners: 0, 
    projects: 0 
  });
  const [recentRequests, setRecentRequests] = useState<PendingRequest[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchPendingCounts();
    
    // Set up real-time updates
    const employeeChannel = supabase
      .channel('pending-employee-notifications')
      .on('postgres_changes', 
        { 
          event: '*', 
          schema: 'public', 
          table: 'pending_employee_requests',
          filter: 'status=eq.pending'
        },
        () => {
          console.log('Employee request status changed, refreshing counts...');
          fetchPendingCounts();
        }
      )
      .subscribe();

    const articleChannel = supabase
      .channel('pending-article-notifications')
      .on('postgres_changes',
        { 
          event: '*', 
          schema: 'public', 
          table: 'pending_article_requests',
          filter: 'status=eq.pending'
        },
        () => {
          console.log('Article request status changed, refreshing counts...');
          fetchPendingCounts();
        }
      )
      .subscribe();

    const entityChannel = supabase
      .channel('pending-entity-notifications')
      .on('postgres_changes',
        { 
          event: '*', 
          schema: 'public', 
          table: 'pending_entities',
          filter: 'status=eq.pending'
        },
        () => {
          console.log('Entity request status changed, refreshing counts...');
          fetchPendingCounts();
        }
      )
      .subscribe();

    const partnerChannel = supabase
      .channel('pending-partner-notifications')
      .on('postgres_changes',
        { 
          event: '*', 
          schema: 'public', 
          table: 'pending_partners',
          filter: 'status=eq.pending'
        },
        () => {
          console.log('Partner request status changed, refreshing counts...');
          fetchPendingCounts();
        }
      )
      .subscribe();

    const projectChannel = supabase
      .channel('pending-project-notifications')
      .on('postgres_changes',
        { 
          event: '*', 
          schema: 'public', 
          table: 'pending_projects',
          filter: 'request_status=eq.pending'
        },
        () => {
          console.log('Project request status changed, refreshing counts...');
          fetchPendingCounts();
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(employeeChannel);
      supabase.removeChannel(articleChannel);
      supabase.removeChannel(entityChannel);
      supabase.removeChannel(partnerChannel);
      supabase.removeChannel(projectChannel);
    };
  }, []);

  const fetchPendingCounts = async () => {
    try {
      setLoading(true);
      
      const [employeesResponse, articlesResponse, entitiesResponse, partnersResponse, projectsResponse] = await Promise.all([
        supabase
          .from('pending_employee_requests')
          .select('id, name, role, created_at')
          .eq('status', 'pending')
          .order('created_at', { ascending: false })
          .limit(5),
        supabase
          .from('pending_article_requests')
          .select('id, title, author, created_at')
          .eq('status', 'pending')
          .order('created_at', { ascending: false })
          .limit(5),
        supabase
          .from('pending_entities')
          .select('id, name, type, created_at')
          .eq('status', 'pending')
          .order('created_at', { ascending: false })
          .limit(5),
        supabase
          .from('pending_partners')
          .select('id, name, type, created_at')
          .eq('status', 'pending')
          .order('created_at', { ascending: false })
          .limit(5),
        supabase
          .from('pending_projects')
          .select('id, title, project_type, created_at')
          .eq('request_status', 'pending')
          .order('created_at', { ascending: false })
          .limit(5)
      ]);

      if (employeesResponse.error) throw employeesResponse.error;
      if (articlesResponse.error) throw articlesResponse.error;
      if (entitiesResponse.error) throw entitiesResponse.error;
      if (partnersResponse.error) throw partnersResponse.error;
      if (projectsResponse.error) throw projectsResponse.error;

      const employeeCount = employeesResponse.data?.length || 0;
      const articleCount = articlesResponse.data?.length || 0;
      const entityCount = entitiesResponse.data?.length || 0;
      const partnerCount = partnersResponse.data?.length || 0;
      const projectCount = projectsResponse.data?.length || 0;

      setPendingCounts({ 
        employees: employeeCount, 
        articles: articleCount, 
        entities: entityCount,
        partners: partnerCount,
        projects: projectCount
      });

      // Format recent requests for display
      const employeeRequests: PendingRequest[] = (employeesResponse.data || []).map(req => ({
        id: req.id,
        type: 'employee' as const,
        title: req.name,
        subtitle: req.role,
        created_at: req.created_at
      }));

      const articleRequests: PendingRequest[] = (articlesResponse.data || []).map(req => ({
        id: req.id,
        type: 'article' as const,
        title: req.title,
        subtitle: `By ${req.author}`,
        created_at: req.created_at
      }));

      const entityRequests: PendingRequest[] = (entitiesResponse.data || []).map(req => ({
        id: req.id,
        type: 'entity' as const,
        title: req.name,
        subtitle: req.type || 'Entity',
        created_at: req.created_at
      }));

      const partnerRequests: PendingRequest[] = (partnersResponse.data || []).map(req => ({
        id: req.id,
        type: 'partner' as const,
        title: req.name,
        subtitle: req.type || 'Partner',
        created_at: req.created_at
      }));

      const projectRequests: PendingRequest[] = (projectsResponse.data || []).map(req => ({
        id: req.id,
        type: 'project' as const,
        title: req.title,
        subtitle: req.project_type || 'Project',
        created_at: req.created_at
      }));

      const allRequests = [...employeeRequests, ...articleRequests, ...entityRequests, ...partnerRequests, ...projectRequests]
        .sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime())
        .slice(0, 5);

      setRecentRequests(allRequests);
    } catch (error) {
      console.error('Error fetching pending counts:', error);
    } finally {
      setLoading(false);
    }
  };

  const totalPending = pendingCounts.employees + pendingCounts.articles + pendingCounts.entities + pendingCounts.partners + pendingCounts.projects;

  if (totalPending === 0) {
    return null;
  }

  return (
    <Popover onOpenChange={(open) => {
      if (open) {
        // When user opens notifications, consider them "viewed"
        // This provides better UX by clearing the badge after viewing
        setTimeout(() => {
          fetchPendingCounts(); // Refresh to get current count
        }, 1000);
      }
    }}>
      <PopoverTrigger asChild>
        <Button variant="ghost" size="sm" className="relative">
          <Bell className="w-4 h-4" />
          {totalPending > 0 && (
            <Badge 
              variant="destructive" 
              className="absolute -top-1 -right-1 h-5 w-5 rounded-full p-0 flex items-center justify-center text-xs"
            >
              {totalPending > 9 ? '9+' : totalPending}
            </Badge>
          )}
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-80 p-0" align="end">
        <div className="p-4 border-b">
          <h3 className="font-semibold">Pending Requests</h3>
          <p className="text-sm text-muted-foreground">
            {totalPending} request{totalPending !== 1 ? 's' : ''} awaiting review
          </p>
        </div>
        
        <div className="p-2">
          <div className="flex gap-2 mb-3">
            {pendingCounts.employees > 0 && (
              <Badge variant="secondary" className="text-xs">
                <User className="w-3 h-3 mr-1" />
                {pendingCounts.employees} Employee{pendingCounts.employees !== 1 ? 's' : ''}
              </Badge>
            )}
            {pendingCounts.articles > 0 && (
              <Badge variant="secondary" className="text-xs">
                <FileText className="w-3 h-3 mr-1" />
                {pendingCounts.articles} Article{pendingCounts.articles !== 1 ? 's' : ''}
              </Badge>
            )}
            {pendingCounts.entities > 0 && (
              <Badge variant="secondary" className="text-xs">
                <User className="w-3 h-3 mr-1" />
                {pendingCounts.entities} Entit{pendingCounts.entities !== 1 ? 'ies' : 'y'}
              </Badge>
            )}
            {pendingCounts.partners > 0 && (
              <Badge variant="secondary" className="text-xs">
                <User className="w-3 h-3 mr-1" />
                {pendingCounts.partners} Partner{pendingCounts.partners !== 1 ? 's' : ''}
              </Badge>
            )}
            {pendingCounts.projects > 0 && (
              <Badge variant="secondary" className="text-xs">
                <FileText className="w-3 h-3 mr-1" />
                {pendingCounts.projects} Project{pendingCounts.projects !== 1 ? 's' : ''}
              </Badge>
            )}
          </div>

          <div className="space-y-2 max-h-60 overflow-y-auto">
            {recentRequests.map((request) => (
              <div key={request.id} className="p-2 hover:bg-accent rounded-md text-sm">
                <div className="flex items-start gap-2">
                  <div className="p-1 bg-primary/10 rounded">
                    {(request.type === 'employee' || request.type === 'entity' || request.type === 'partner') ? (
                      <User className="w-3 h-3 text-primary" />
                    ) : (
                      <FileText className="w-3 h-3 text-primary" />
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-medium truncate">{request.title}</p>
                    <p className="text-xs text-muted-foreground truncate">{request.subtitle}</p>
                    <div className="flex items-center gap-1 text-xs text-muted-foreground mt-1">
                      <Clock className="w-3 h-3" />
                      {new Date(request.created_at).toLocaleDateString()}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="pt-3 border-t mt-3">
            <Link to="/admin/approvals">
              <Button variant="outline" size="sm" className="w-full">
                View All Requests
              </Button>
            </Link>
          </div>
        </div>
      </PopoverContent>
    </Popover>
  );
}