import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Crown, Plus, UserCircle, Mail, Phone, Users } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from '@/hooks/useAuth';
import { useToast } from '@/hooks/use-toast';
import { WikiLinkParser } from '@/components/wiki/WikiLinkParser';

interface Leader {
  id: string;
  name: string;
  title: string;
  bio?: string;
  email?: string;
  phone?: string;
  image?: string;
  slug: string;
  sort_order: number;
}

export const Leadership = () => {
  const [leaders, setLeaders] = useState<Leader[]>([]);
  const [loading, setLoading] = useState(true);
  const { user } = useAuth();
  const { toast } = useToast();

  useEffect(() => {
    fetchLeaders();
  }, []);

  const fetchLeaders = async () => {
    try {
      const { data, error } = await supabase
        .from('leaders')
        .select('*')
        .order('sort_order', { ascending: true });

      if (error) throw error;
      setLeaders(data || []);
    } catch (error: any) {
      toast({
        title: "Error",
        description: "Failed to load leadership data",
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
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3].map(i => (
              <div key={i} className="h-64 bg-muted/30 rounded-lg"></div>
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
          <h1 className="text-3xl md:text-4xl font-bold text-foreground flex items-center space-x-3">
            <Crown className="w-8 h-8 text-primary" />
            <span>Executive Leadership</span>
          </h1>
          {user && (
            <Link to="/admin/add-leader">
              <Button className="flex items-center space-x-2">
                <Plus className="w-4 h-4" />
                <span>Add Leader</span>
              </Button>
            </Link>
          )}
        </div>
        <p className="text-lg text-muted-foreground max-w-3xl">
          Meet our distinguished executive leadership team. These visionaries guide our organization's 
          strategic direction and drive our mission forward with their expertise and dedication.
        </p>
      </section>

      {leaders.length === 0 ? (
        <div className="text-center py-12 text-muted-foreground">
          <Crown className="w-12 h-12 mx-auto mb-4 opacity-50" />
          <p className="text-lg mb-2">No leadership profiles found</p>
          {user && (
            <Link to="/admin/add-leader">
              <Button variant="outline">Add First Leader</Button>
            </Link>
          )}
        </div>
      ) : (
        <>
          {/* Leadership Statistics */}
          <section className="bg-muted/30 rounded-lg p-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-center">
              <div className="space-y-1">
                <div className="text-2xl font-bold text-primary">{leaders.length}</div>
                <div className="text-sm text-muted-foreground">Executive Leaders</div>
              </div>
              <div className="space-y-1">
                <div className="text-2xl font-bold text-primary">
                  {leaders.filter(leader => 
                    leader.title.toLowerCase().includes('chairman') || 
                    leader.title.toLowerCase().includes('md') ||
                    leader.title.toLowerCase().includes('managing director')
                  ).length}
                </div>
                <div className="text-sm text-muted-foreground">Board Leadership</div>
              </div>
              <div className="space-y-1">
                <div className="text-2xl font-bold text-primary">
                  {leaders.filter(leader => leader.email).length}
                </div>
                <div className="text-sm text-muted-foreground">Contact Available</div>
              </div>
            </div>
          </section>

          {/* Leadership Profiles */}
          <section className="space-y-6">
            <h2 className="text-2xl font-semibold text-foreground border-b border-border pb-2">
              Leadership Team
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {leaders.map((leader) => (
                <article key={leader.id} className="space-y-4 p-6 bg-muted/20 rounded-lg border border-border">
                  {/* Profile Picture */}
                  <div className="flex justify-center">
                    {leader.image ? (
                      <img 
                        src={leader.image} 
                        alt={`${leader.name}'s profile`}
                        className="w-24 h-24 rounded-full object-cover border-4 border-border shadow-lg"
                      />
                    ) : (
                      <div className="w-24 h-24 rounded-full bg-muted border-4 border-border flex items-center justify-center shadow-lg">
                        <UserCircle className="w-12 h-12 text-muted-foreground" />
                      </div>
                    )}
                  </div>

                  {/* Leader Info */}
                  <div className="text-center space-y-2">
                    <h3 className="text-xl font-bold text-foreground">
                      <Link 
                        to={`/leadership/${leader.slug}`}
                        className="wiki-link hover:text-primary-dark"
                      >
                        {leader.name}
                      </Link>
                    </h3>
                    <div className="text-primary font-semibold">{leader.title}</div>
                  </div>

                  {/* Bio Preview */}
                 {/* {leader.bio && (
  <p className="text-sm text-muted-foreground leading-relaxed line-clamp-3 text-center">
    <WikiLinkParser
      text={
        leader.bio.length > 120 
          ? `${leader.bio.substring(0, 120)}...` 
          : leader.bio
      } 
    />
  </p>
)} */}


                  {/* Contact Information */}
                  {/* {(leader.email || leader.phone) && (
                    <div className="space-y-2 text-sm">
                      {leader.email && (
                        <div className="flex items-center justify-center space-x-2 text-muted-foreground">
                          <Mail className="w-4 h-4" />
                          <a href={`mailto:${leader.email}`} className="wiki-link">
                            Contact
                          </a>
                        </div>
                      )}
                      {leader.phone && (
                        <div className="flex items-center justify-center space-x-2 text-muted-foreground">
                          <Phone className="w-4 h-4" />
                          <span>{leader.phone}</span>
                        </div>
                      )}
                    </div>
                  )} */}

                  {/* Action Link */}
                  <div className="text-center pt-2">
                    <Link 
                      to={`/leadership/${leader.slug}`}
                      className="text-primary hover:text-primary-dark font-medium text-sm transition-colors"
                    >
                      View full profile →
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </section>

          {/* Leadership Mission */}
          <section className="bg-muted/30 rounded-lg p-6 space-y-4">
            <h2 className="text-xl font-semibold text-foreground flex items-center space-x-2">
              <Users className="w-5 h-5 text-primary" />
              <span>Our Leadership Philosophy</span>
            </h2>
            <p className="text-muted-foreground leading-relaxed">
              Our executive leadership team brings together decades of experience across diverse sectors. 
              They are committed to fostering innovation, maintaining excellence, and ensuring sustainable 
              growth while upholding the highest standards of integrity and transparency in all our operations.
            </p>
          </section>
        </>
      )}
    </div>
  );
};