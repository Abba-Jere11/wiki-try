import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Building, Plus, MapPin, Users, Calendar } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from '@/hooks/useAuth';
import { useToast } from '@/hooks/use-toast';

interface Entity {
  id: string;
  name: string;
  type: string;
  description?: string;
  location?: string;
  address?: string;
  head_person?: string;
  established_date?: string;
  employee_count: number;
  slug: string;
  parent_entity_id?: string;
}

export const Entities = () => {
  const [entities, setEntities] = useState<Entity[]>([]);
  const [loading, setLoading] = useState(true);
  const { user } = useAuth();
  const { toast } = useToast();

  useEffect(() => {
    fetchEntities();
  }, []);

  const fetchEntities = async () => {
    try {
      const { data, error } = await supabase
        .from('entities')
        .select('*')
        .order('name');

      if (error) throw error;
      setEntities(data || []);
    } catch (error: any) {
      toast({
        title: "Error",
        description: "Failed to load entities",
        variant: "destructive"
      });
    } finally {
      setLoading(false);
    }
  };

  // Group entities by type
  const entitiesByType = entities.reduce((acc, entity) => {
    const type = entity.type || 'Other';
    if (!acc[type]) {
      acc[type] = [];
    }
    acc[type].push(entity);
    return acc;
  }, {} as Record<string, Entity[]>);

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
            Our Entities
          </h1>
          {user && (
            <Link to="/admin/add-entity">
              <Button className="flex items-center space-x-2">
                <Plus className="w-4 h-4" />
                <span>Add Entity</span>
              </Button>
            </Link>
          )}
        </div>
        <p className="text-lg text-muted-foreground max-w-3xl">
          Explore our organizational structure including offices, branches, and operational entities.
        </p>
      </section>

      {entities.length === 0 ? (
        <div className="text-center py-12 text-muted-foreground">
          <Building className="w-12 h-12 mx-auto mb-4 opacity-50" />
          <p className="text-lg mb-2">No entities found</p>
          {user && (
            <Link to="/admin/add-entity">
              <Button variant="outline">Add First Entity</Button>
            </Link>
          )}
        </div>
      ) : (
        <div className="space-y-8">
          {Object.entries(entitiesByType).map(([type, typeEntities]) => (
            <section key={type} className="space-y-4">
              <div className="border-b border-border pb-2">
                <h2 className="text-2xl font-semibold text-foreground flex items-center space-x-2">
                  <Building className="w-6 h-6 text-primary" />
                  <span>{type}</span>
                </h2>
                <p className="text-sm text-muted-foreground mt-1">
                  {typeEntities.length} entit{typeEntities.length !== 1 ? 'ies' : 'y'}
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {typeEntities.map((entity) => (
                  <article key={entity.id} className="space-y-4 p-6 bg-muted/20 rounded-lg">
                    <div className="flex items-start space-x-4">
                      <div className="w-12 h-12 rounded-lg bg-muted border-2 border-border flex items-center justify-center">
                        <Building className="w-6 h-6 text-muted-foreground" />
                      </div>

                      <div className="flex-1 min-w-0 space-y-2">
                        <h3 className="text-xl font-semibold text-foreground">
                          <Link 
                            to={`/entities/${entity.slug}`}
                            className="wiki-link hover:text-primary-dark"
                          >
                            {entity.name}
                          </Link>
                        </h3>
                        <div className="text-primary font-medium">{entity.type}</div>
                      </div>
                    </div>

                    {entity.description && (
                      <p className="text-sm text-muted-foreground leading-relaxed line-clamp-3">
                        {entity.description}
                      </p>
                    )}

                    <div className="space-y-1 text-sm text-muted-foreground">
                      {entity.location && (
                        <div className="flex items-center space-x-2">
                          <MapPin className="w-4 h-4" />
                          <span>{entity.location}</span>
                        </div>
                      )}
                      {entity.employee_count > 0 && (
                        <div className="flex items-center space-x-2">
                          <Users className="w-4 h-4" />
                          <span>{entity.employee_count} employees</span>
                        </div>
                      )}
                      {entity.established_date && (
                        <div className="flex items-center space-x-2">
                          <Calendar className="w-4 h-4" />
                          <span>Est. {new Date(entity.established_date).getFullYear()}</span>
                        </div>
                      )}
                    </div>

                    <Link 
                      to={`/entities/${entity.slug}`}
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