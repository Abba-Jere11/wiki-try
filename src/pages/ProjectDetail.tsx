import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { supabase } from '@/integrations/supabase/client';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import { toast } from 'sonner';
import { ArrowLeft, Target, Calendar, Users, DollarSign, Badge, CheckCircle } from 'lucide-react';
import { WikiLinkParser } from '@/components/wiki/WikiLinkParser';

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
  team_members?: string[];
  objectives?: string[];
  deliverables?: string[];
  content_sections: any[];
}

export const ProjectDetail = () => {
  const { slug } = useParams();
  const navigate = useNavigate();
  const [project, setProject] = useState<Project | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (slug) {
      fetchProject();
    }
  }, [slug]);

  const fetchProject = async () => {
    try {
      const { data, error } = await supabase
        .from('projects')
        .select('*')
        .eq('slug', slug)
        .maybeSingle();

      if (error) throw error;
      setProject(data ? {
        ...data,
        content_sections: Array.isArray(data.content_sections) ? data.content_sections : []
      } : null);
    } catch (error: any) {
      toast.error("Failed to load project data");
    } finally {
      setLoading(false);
    }
  };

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
      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          <div className="lg:col-span-3 space-y-8">
            <Skeleton className="h-16 w-full" />
            <Skeleton className="h-64 w-full" />
          </div>
          <div className="space-y-6">
            <Skeleton className="h-96 w-full" />
          </div>
        </div>
      </div>
    );
  }

  if (!project) {
    return (
      <div className="container mx-auto px-4 py-8 text-center">
        <h1 className="text-2xl font-bold mb-4">Project Not Found</h1>
        <p className="text-muted-foreground mb-6">The requested project could not be found.</p>
        <Button onClick={() => navigate('/projects')}>
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back to Projects
        </Button>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Main Content */}
        <div className="lg:col-span-3 space-y-8">
          <div className="mb-8">
            <h1 className="text-4xl font-bold mb-2">{project.title}</h1>
            <div className="flex flex-wrap gap-2 mb-4">
              <span className={`px-3 py-1 rounded-md text-sm ${getStatusColor(project.status)}`}>
                {project.status.replace('_', ' ')}
              </span>
              <span className="bg-secondary/10 text-secondary px-3 py-1 rounded-md text-sm">
                {project.project_type}
              </span>
            </div>
          </div>

          {/* Description */}
        {project.description && (
  <section className="space-y-4">
    <h2 className="text-2xl font-semibold">Project Overview</h2>
    <div className="text-muted-foreground leading-relaxed">
      <WikiLinkParser text={project.description.trim()} />
    </div>
  </section>
)}


          {/* Objectives */}
          {project.objectives && project.objectives.length > 0 && (
            <section className="space-y-4">
              <h2 className="text-2xl font-semibold">Objectives</h2>
              <ul className="space-y-2">
                {project.objectives.map((objective, index) => (
                  <li key={index} className="flex items-start space-x-2">
                    <Target className="w-4 h-4 text-primary mt-1 flex-shrink-0" />
                    <span className="text-muted-foreground">{objective}</span>
                  </li>
                ))}
              </ul>
            </section>
          )}

          {/* Deliverables */}
          {project.deliverables && project.deliverables.length > 0 && (
            <section className="space-y-4">
              <h2 className="text-2xl font-semibold">Deliverables</h2>
              <ul className="space-y-2">
                {project.deliverables.map((deliverable, index) => (
                  <li key={index} className="flex items-start space-x-2">
                    <CheckCircle className="w-4 h-4 text-primary mt-1 flex-shrink-0" />
                    <span className="text-muted-foreground">{deliverable}</span>
                  </li>
                ))}
              </ul>
            </section>
          )}

          {/* Dynamic Content Sections */}
          {project.content_sections && project.content_sections.length > 0 && (
            <div className="space-y-8">
              {project.content_sections.map((section: any, index: number) => (
                <section key={index} className="space-y-4">
                  <h2 className="text-2xl font-semibold">{section.title}</h2>
                  <div className="prose prose-sm max-w-none dark:prose-invert">
                    {section.content.split('\n').map((paragraph: string, pIndex: number) => (
                      <p key={pIndex} className="mb-4 text-muted-foreground leading-relaxed">
                        {paragraph}
                      </p>
                    ))}
                  </div>
                </section>
              ))}
            </div>
          )}
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Project Info Box */}
          <div className="bg-muted/30 rounded-lg p-6 space-y-4">
            <div className="text-center">
              <div className="w-16 h-16 mx-auto rounded-lg bg-muted border-2 border-border flex items-center justify-center">
                <Target className="w-8 h-8 text-muted-foreground" />
              </div>
            </div>
            
            <div className="space-y-3 text-sm">
              <div className="flex items-center space-x-2">
                <Badge className="w-4 h-4 text-muted-foreground" />
                <span className="font-medium">Type:</span>
                <span>{project.project_type}</span>
              </div>
              
              <div className="flex items-center space-x-2">
                <Target className="w-4 h-4 text-muted-foreground" />
                <span className="font-medium">Status:</span>
                <span className="capitalize">{project.status.replace('_', ' ')}</span>
              </div>
              
              {project.start_date && (
                <div className="flex items-center space-x-2">
                  <Calendar className="w-4 h-4 text-muted-foreground" />
                  <span className="font-medium">Start:</span>
                  <span>{new Date(project.start_date).toLocaleDateString()}</span>
                </div>
              )}
              
              {project.end_date && (
                <div className="flex items-center space-x-2">
                  <Calendar className="w-4 h-4 text-muted-foreground" />
                  <span className="font-medium">End:</span>
                  <span>{new Date(project.end_date).toLocaleDateString()}</span>
                </div>
              )}
              
              {project.project_manager && (
                <div className="flex items-center space-x-2">
                  <Users className="w-4 h-4 text-muted-foreground" />
                  <span className="font-medium">Manager:</span>
                  <span>{project.project_manager}</span>
                </div>
              )}
              
              {project.budget_range && (
                <div className="flex items-center space-x-2">
                  <DollarSign className="w-4 h-4 text-muted-foreground" />
                  <span className="font-medium">Budget:</span>
                  <span>{project.budget_range}</span>
                </div>
              )}
            </div>

            {/* Team Members */}
            {project.team_members && project.team_members.length > 0 && (
              <div className="border-t pt-4">
                <h4 className="font-medium text-sm mb-2">Team Members</h4>
                <div className="space-y-1">
                  {project.team_members.map((member, index) => (
                    <div key={index} className="text-sm text-muted-foreground">
                      {member}
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Navigation */}
          <div className="space-y-3">
            <Button variant="outline" onClick={() => navigate('/projects')} className="w-full">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Projects
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};