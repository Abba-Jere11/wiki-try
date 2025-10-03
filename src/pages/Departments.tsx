import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Building, Users, MapPin, User, Plus } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from '@/hooks/useAuth';
import { useToast } from '@/hooks/use-toast';
import { WikiLinkParser } from '@/components/wiki/WikiLinkParser';

interface Department {
  id: string;
  name: string;
  description: string;
  head?: string;
  location?: string;
  employee_count: number;
  slug: string;
}

export const Departments = () => {
  const [departments, setDepartments] = useState<Department[]>([]);
  const [loading, setLoading] = useState(true);
  const { user } = useAuth();
  const { toast } = useToast();

  useEffect(() => {
    fetchDepartments();
  }, []);

  const fetchDepartments = async () => {
    try {
      const { data, error } = await supabase
        .from('departments')
        .select('*')
        .order('name');

      if (error) throw error;
      setDepartments(data || []);
    } catch (error: any) {
      toast({
        title: "Error",
        description: "Failed to load departments",
        variant: "destructive"
      });
    } finally {
      setLoading(false);
    }
  };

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
          <h1 className="text-2xl md:text-3xl font-bold text-foreground mb-5">
            Organizational Departments
          </h1>
          
        </div>
        {user && (
            <Link to="/admin/add-department">
              <Button className="flex items-center space-x-2">
                <Plus className="w-4 h-4" />
                <span>Add Department</span>
              </Button>
            </Link>
          )}
        {/* <p className="text-lg text-muted-foreground max-w-3xl">
          Our organization is structured into specialized departments, each contributing 
          unique expertise and capabilities to our collective success. Explore detailed 
          information about each department's mission, leadership, and team composition.
        </p> */}
      </section>

      {departments.length === 0 ? (
        <div className="text-center py-12 text-muted-foreground">
          <Building className="w-12 h-12 mx-auto mb-4 opacity-50" />
          <p className="text-lg mb-2">No departments found</p>
          {user && (
            <Link to="/admin/add-department">
              <Button variant="outline">Add First Department</Button>
            </Link>
          )}
        </div>
      ) : (
        <>
          {/* Department Grid */}
          <section className="space-y-8">
            {departments.map((department) => (
              <article key={department.id} className="border-b border-border pb-8 last:border-b-0">
                <div className="space-y-4">
                  {/* Department Header */}
                  <div className="space-y-2">
                    <h2 className="text-2xl font-semibold text-foreground">
                      <Link 
                        to={`/departments/${department.slug}`}
                        className="wiki-link hover:text-primary-dark flex items-center space-x-2"
                      >
                        <Building className="w-6 h-6" />
                        <span>{department.name}</span>
                      </Link>
                    </h2>
                    
                    {/* Department Metadata */}
                    <div className="flex flex-wrap items-center gap-6 text-sm text-muted-foreground">
                      {department.head && (
                        <div className="flex items-center space-x-1">
                          <User className="w-4 h-4" />
                          <span>Department Head: {department.head}</span>
                        </div>
                      )}
                      <div className="flex items-center space-x-1">
                        <Users className="w-4 h-4" />
                        <span>{department.employee_count} employees</span>
                      </div>
                      {department.location && (
                        <div className="flex items-center space-x-1">
                          <MapPin className="w-4 h-4" />
                          <span>{department.location}</span>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Department Description */}
                 {/* <p className="text-muted-foreground leading-relaxed">
  <WikiLinkParser text={department.description} />
</p> */}


                  {/* Action Link */}
                  <div className="pt-2">
                    <Link 
                      to={`/departments/${department.slug}`}
                      className="text-primary hover:text-primary-dark font-medium text-sm transition-colors"
                    >
                      View department details and team members →
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </section>

          {/* Department Summary */}
          <section className="bg-muted/30 rounded-lg p-6 space-y-4">
            <h2 className="text-xl font-semibold text-foreground">Department Overview</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
              <div className="space-y-1">
                <div className="font-medium text-foreground">Total Departments</div>
                <div className="text-2xl font-bold text-primary">{departments.length}</div>
              </div>
              <div className="space-y-1">
                <div className="font-medium text-foreground">Total Employees</div>
                <div className="text-2xl font-bold text-primary">
                  {departments.reduce((sum, dept) => sum + dept.employee_count, 0)}
                </div>
              </div>
              <div className="space-y-1">
                <div className="font-medium text-foreground">Average Team Size</div>
                <div className="text-2xl font-bold text-primary">
                  {departments.length > 0 ? Math.round(departments.reduce((sum, dept) => sum + dept.employee_count, 0) / departments.length) : 0}
                </div>
              </div>
            </div>
          </section>
        </>
      )}
    </div>
  );
};