import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Users, Building, Plus, ChevronDown, ChevronUp } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from '@/hooks/useAuth';
import { useToast } from '@/hooks/use-toast';

interface Person {
  id: string;
  name: string;
  role: string;
  department: string;
  slug: string;
}

interface Partner {
  id: string;
  name: string;
  type: string;
  partnership_type: string;
  slug: string;
}

interface Entity {
  id: string;
  name: string;
  type: string;
  location?: string;
  slug: string;
}

interface Project {
  id: string;
  title: string;
  status: string;
  slug: string;
}

export const Home = () => {
  const [people, setPeople] = useState<Person[]>([]);
  const [partners, setPartners] = useState<Partner[]>([]);
  const [entities, setEntities] = useState<Entity[]>([]);
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const { toast } = useToast();

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [peopleRes, partnersRes, entitiesRes, projectsRes] = await Promise.all([
        supabase.from('employees').select('id, name, role, department, slug').order('name'),
        supabase.from('partners').select('id, name, type, partnership_type, slug').order('name'),
        supabase.from('entities').select('id, name, type, location, slug').order('name'),
        supabase.from('projects').select('id, title, status, slug').order('title')
      ]);

      if (peopleRes.error) throw peopleRes.error;
      if (partnersRes.error) throw partnersRes.error;
      if (entitiesRes.error) throw entitiesRes.error;
      if (projectsRes.error) throw projectsRes.error;

      setPeople(peopleRes.data || []);
      setPartners(partnersRes.data || []);
      setEntities(entitiesRes.data || []);
      setProjects(projectsRes.data || []);
    } catch (error: any) {
      toast({
        title: "Error",
        description: "Failed to load data",
        variant: "destructive"
      });
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="w-full p-4">
        <div className="animate-pulse">
          <div className="h-8 bg-muted/30 rounded mb-4 max-w-md"></div>
          <div className="grid grid-cols-4 gap-5">
            {[1, 2, 3, 4, 5].map(i => (
              <div key={i} className="h-48 bg-muted/30 rounded"></div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto space-y-12">
      {/* Hero Section */}
      <section className="text-center space-y-6 py-12">
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground">The Official Thinklab Encyclopedia</h1>
        {/* <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
          Your comprehensive source for organizational information, department insights,
          employee directory, and the latest news and developments within our company.
        </p>

        <div className="flex flex-wrap justify-center gap-4 pt-4">
          <Button asChild size="lg" className="text-base">
            <Link to="/departments" className="flex items-center space-x-2">
              <Building className="w-5 h-5" />
              <span>Explore Departments</span>
            </Link>
          </Button>

          <Button asChild variant="outline" size="lg" className="text-base">
            <Link to="/employees" className="flex items-center space-x-2">
              <Users className="w-5 h-5" />
              <span>The Think-Lab Family</span>
            </Link>
          </Button>
        </div> */}
      </section>

      {/* Family Sections */}
      <div className="max-w-7xl mx-auto ">
        <section className="space-y-8">
          <FamilySection
            title="Our People"
            addLink="/request/employee"
            addLabel="Add Person"
            items={people}
            basePath="/employees"
            emptyMessage="No people found."
            renderItem={(person: Person) => (
              <>
                <span className="text-primary text-xs hover:underline font-medium">{person.name}</span>
               
              </>
            )}
          />

          <FamilySection
            title="Our Partners"
            addLink="/request-partner"
            addLabel="Add Partner"
            items={partners}
            basePath="/partners"
            emptyMessage="No partners found."
            renderItem={(partner: Partner) => (
              <>
                <span className="text-primary text-xs hover:underline font-medium">{partner.name}</span>
                
              </>
            )}
          />

          <FamilySection
            title="Our Entities"
            addLink="/request-entity"
            addLabel="Add Entity"
            items={entities}
            basePath="/entities"
            emptyMessage="No entities found."
            renderItem={(entity: Entity) => (
              <>
                <span className="text-primary text-xs hover:underline font-medium">{entity.name}</span>
                
              </>
            )}
          />

          <FamilySection
            title="Our Projects"
            addLink="/request-project"
            addLabel="Add Project"
            items={projects}
            basePath="/projects"
            emptyMessage="No projects found."
            renderItem={(project: Project) => (
              <>
                <span className="text-primary text-xs hover:underline font-medium">{project.title}</span>
                
              </>
            )}
          />
        </section>
        <footer className="mt-6 border-t border-gray-300 bg-gray-50 text-xs text-gray-600 px-4 py-4">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row justify-between gap-3">
          <div className="space-y-1">
            <p>
              Welcome to{' '}
              <Link to="/" className="text-red-600 hover:underline font-medium">
                Thinklab Wiki
              </Link>
              , the internal knowledge base of <span className='italic text-red-600 '>Thinklab Group</span>
              
              .
            </p>
            <p>Content may be updated collaboratively by authorized staff.</p>
            
          </div>
          <div className="flex flex-wrap gap-3">
            <Link to="https://thinklabgroup.com.ng/" className="text-red-600 hover:underline">
              Go to Our Website
            </Link>
            
          </div>
        </div>
      </footer>
      </div>
    </div>
  );
};

/* ---------- Reusable Family Section ---------- */
interface FamilySectionProps<T> {
  title: string;
  addLink: string;
  addLabel: string;
  items: T[];
  basePath: string;
  emptyMessage: string;
  renderItem: (item: T) => JSX.Element;
}

const FamilySection = <T extends { id: string; slug: string }>({
  title,
  addLink,
  addLabel,
  items,
  basePath,
  emptyMessage,
  renderItem
}: FamilySectionProps<T>) => {
  const [expanded, setExpanded] = useState(false);

  // collapse = 80 items (20 per column × 4 cols)
  const maxVisible = 80;
  const visibleItems = expanded ? items : items.slice(0, maxVisible);

  return (
    <div className="p-6 bg-muted/30 rounded-lg space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold text-foreground">{title}</h3>
        <Button asChild size="sm" variant="outline" className="text-xs h-7">
          <Link to={addLink} className="flex items-center">
            <Plus className="w-3 h-3 mr-1" />
            {addLabel}
          </Link>
        </Button>
      </div>

      {items.length === 0 ? (
        <p className="text-sm text-muted-foreground italic">{emptyMessage}</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-5">
          {visibleItems.map((item) => (
            <div key={item.id} className="text-sm leading-relaxed">
              <Link to={`${basePath}/${item.slug}`}>{renderItem(item)}</Link>
            </div>
          ))}
        </div>
      )}

      {items.length > maxVisible && (
        <div className="flex justify-center pt-4">
          <Button
            variant="ghost"
            size="sm"
            className="flex items-center space-x-1"
            onClick={() => setExpanded(!expanded)}
          >
            {expanded ? (
              <>
                <ChevronUp className="w-4 h-4" />
                <span>Show Less</span>
              </>
            ) : (
              <>
                <ChevronDown className="w-4 h-4" />
                <span>Show More</span>
              </>
            )}
          </Button>
        </div>
      )}

      
    </div>
  );
};
