import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Target, Plus, Calendar, Users, Building, DollarSign } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from '@/hooks/useAuth';
import { useToast } from '@/hooks/use-toast';

interface Project {
  id: string;
  title: string;
  description?: string;
  status: string;
  start_date?: string;
  end_date?: string;
  budget_range?: string;
  project_type: string;
  project_manager?: string;
  slug: string;
}

export const Projects = () => {
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const { user } = useAuth();
  const { toast } = useToast();

  useEffect(() => {
    fetchProjects();
  }, []);

  const fetchProjects = async () => {
    try {
      const { data, error } = await supabase
        .from('projects')
        .select('*')
        .order('title');

      if (error) throw error;
      setProjects(data || []);
    } catch (error: any) {
      toast({
        title: "Error",
        description: "Failed to load projects",
        variant: "destructive"
      });
    } finally {
      setLoading(false);
    }
  };

  // Group projects by status
  const projectsByStatus = projects.reduce((acc, project) => {
    const status = project.status || 'active';
    if (!acc[status]) {
      acc[status] = [];
    }
    acc[status].push(project);
    return acc;
  }, {} as Record<string, Project[]>);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'bg-green-100 text-green-700';
      case 'completed': return 'bg-blue-100 text-blue-700';
      case 'on_hold': return 'bg-yellow-100 text-yellow-700';
      case 'cancelled': return 'bg-red-100 text-red-700';
      default: return 'bg-gray-100 text-gray-700';
    }
  };

  if (loading) {
    return (
      <div className="max-w-6xl mx-auto p-6">
        <div className="animate-pulse space-y-8">
          <div className="h-32 bg-muted/30 rounded-lg"></div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[1, 2, 3, 4].map(i => (
              <div key={i} className="h-48 bg-muted/30 rounded-lg"></div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto p-6 space-y-8">
      <section className="space-y-4">
        <div className="flex justify-between items-center">
          <h1 className="text-3xl md:text-4xl font-bold text-foreground">
            Our Projects
          </h1>
          {user && (
            <Link to="/admin/add-project">
              <Button className="flex items-center space-x-2">
                <Plus className="w-4 h-4" />
                <span>Add Project</span>
              </Button>
            </Link>
          )}
        </div>
        <p className="text-lg text-muted-foreground max-w-3xl">
          Discover our ongoing and completed projects that drive innovation and deliver value.
        </p>
      </section>

      {projects.length === 0 ? (
        <div className="text-center py-12 text-muted-foreground">
          <Target className="w-12 h-12 mx-auto mb-4 opacity-50" />
          <p className="text-lg mb-2">No projects found</p>
          {user && (
            <Link to="/admin/add-project">
              <Button variant="outline">Add First Project</Button>
            </Link>
          )}
        </div>
      ) : (
        <div className="space-y-8">
          {Object.entries(projectsByStatus).map(([status, statusProjects]) => (
            <section key={status} className="space-y-4">
              <div className="border-b border-border pb-2">
                <h2 className="text-2xl font-semibold text-foreground flex items-center space-x-2">
                  <Target className="w-6 h-6 text-primary" />
                  <span className="capitalize">{status.replace('_', ' ')} Projects</span>
                </h2>
                <p className="text-sm text-muted-foreground mt-1">
                  {statusProjects.length} project{statusProjects.length !== 1 ? 's' : ''}
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {statusProjects.map((project) => (
                  <article key={project.id} className="space-y-4 p-6 bg-muted/20 rounded-lg">
                    <div className="flex items-start space-x-4">
                      <div className="w-12 h-12 rounded-lg bg-muted border-2 border-border flex items-center justify-center">
                        <Target className="w-6 h-6 text-muted-foreground" />
                      </div>

                      <div className="flex-1 min-w-0 space-y-2">
                        <h3 className="text-xl font-semibold text-foreground">
                          <Link 
                            to={`/projects/${project.slug}`}
                            className="wiki-link hover:text-primary-dark"
                          >
                            {project.title}
                          </Link>
                        </h3>
                        <div className="flex flex-wrap gap-2">
                          <span className={`px-2 py-1 rounded-md text-sm ${getStatusColor(project.status)}`}>
                            {project.status.replace('_', ' ')}
                          </span>
                          <span className="bg-secondary/10 text-secondary px-2 py-1 rounded-md text-sm">
                            {project.project_type}
                          </span>
                        </div>
                      </div>
                    </div>

                    {project.description && (
                      <p className="text-sm text-muted-foreground leading-relaxed line-clamp-3">
                        {project.description}
                      </p>
                    )}

                    <div className="space-y-1 text-sm text-muted-foreground">
                      {project.start_date && (
                        <div className="flex items-center space-x-2">
                          <Calendar className="w-4 h-4" />
                          <span>Started: {new Date(project.start_date).toLocaleDateString()}</span>
                        </div>
                      )}
                      {project.end_date && (
                        <div className="flex items-center space-x-2">
                          <Calendar className="w-4 h-4" />
                          <span>Deadline: {new Date(project.end_date).toLocaleDateString()}</span>
                        </div>
                      )}
                      {project.project_manager && (
                        <div className="flex items-center space-x-2">
                          <Users className="w-4 h-4" />
                          <span>Manager: {project.project_manager}</span>
                        </div>
                      )}
                      {project.budget_range && (
                        <div className="flex items-center space-x-2">
                          <DollarSign className="w-4 h-4" />
                          <span>Budget: {project.budget_range}</span>
                        </div>
                      )}
                    </div>

                    <Link 
                      to={`/projects/${project.slug}`}
                      className="text-primary hover:text-primary-dark font-medium text-sm transition-colors inline-block pt-1"
                    >
                      View details →
                    </Link>
                  </article>
                ))}
              </div>
            </section>
          ))}
        </div>
      )}
    </div>
  );
};