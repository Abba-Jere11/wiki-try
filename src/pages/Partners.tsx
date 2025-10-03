import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Briefcase, Plus, Building, Globe, Mail, Phone } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from '@/hooks/useAuth';
import { useToast } from '@/hooks/use-toast';

interface Partner {
  id: string;
  name: string;
  type: string;
  description: string;
  logo?: string;
  website?: string;
  contact_email?: string;
  contact_phone?: string;
  partnership_type: string;
  partnership_date?: string;
  status: string;
  slug: string;
}

export const Partners = () => {
  const [partners, setPartners] = useState<Partner[]>([]);
  const [loading, setLoading] = useState(true);
  const { user } = useAuth();
  const { toast } = useToast();

  useEffect(() => {
    fetchPartners();
  }, []);

  const fetchPartners = async () => {
    try {
      const { data, error } = await supabase
        .from('partners')
        .select('*')
        .order('name');

      if (error) throw error;
      setPartners(data || []);
    } catch (error: any) {
      toast({
        title: "Error",
        description: "Failed to load partners",
        variant: "destructive"
      });
    } finally {
      setLoading(false);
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
            Our Partners
          </h1>
          {user && (
            <Link to="/admin/add-partner">
              <Button className="flex items-center space-x-2">
                <Plus className="w-4 h-4" />
                <span>Add Partner</span>
              </Button>
            </Link>
          )}
        </div>
        <p className="text-lg text-muted-foreground max-w-3xl">
          Discover our strategic partnerships and collaborative relationships that drive innovation and growth.
        </p>
      </section>

      {partners.length === 0 ? (
        <div className="text-center py-12 text-muted-foreground">
          <Briefcase className="w-12 h-12 mx-auto mb-4 opacity-50" />
          <p className="text-lg mb-2">No partners found</p>
          {user && (
            <Link to="/admin/add-partner">
              <Button variant="outline">Add First Partner</Button>
            </Link>
          )}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {partners.map((partner) => (
            <article key={partner.id} className="space-y-4 p-6 bg-muted/20 rounded-lg">
              <div className="flex items-start space-x-4">
                {partner.logo ? (
                  <img 
                    src={partner.logo} 
                    alt={`${partner.name} logo`}
                    className="w-16 h-16 rounded-lg object-cover border-2 border-border"
                  />
                ) : (
                  <div className="w-16 h-16 rounded-lg bg-muted border-2 border-border flex items-center justify-center">
                    <Building className="w-8 h-8 text-muted-foreground" />
                  </div>
                )}

                <div className="flex-1 min-w-0 space-y-2">
                  <h3 className="text-xl font-semibold text-foreground">
                    <Link 
                      to={`/partners/${partner.slug}`}
                      className="wiki-link hover:text-primary-dark"
                    >
                      {partner.name}
                    </Link>
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    <span className="text-sm bg-primary/10 text-primary px-2 py-1 rounded-md">
                      {partner.type}
                    </span>
                    <span className="text-sm bg-secondary/10 text-secondary px-2 py-1 rounded-md">
                      {partner.partnership_type}
                    </span>
                  </div>
                </div>
              </div>

              {partner.description && (
                <p className="text-sm text-muted-foreground leading-relaxed line-clamp-3">
                  {partner.description}
                </p>
              )}

              <div className="space-y-1 text-sm text-muted-foreground">
                {partner.contact_email && (
                  <div className="flex items-center space-x-2">
                    <Mail className="w-4 h-4" />
                    <a href={`mailto:${partner.contact_email}`} className="wiki-link">
                      {partner.contact_email}
                    </a>
                  </div>
                )}
                {partner.contact_phone && (
                  <div className="flex items-center space-x-2">
                    <Phone className="w-4 h-4" />
                    <span>{partner.contact_phone}</span>
                  </div>
                )}
                {partner.website && (
                  <div className="flex items-center space-x-2">
                    <Globe className="w-4 h-4" />
                    <a href={partner.website} target="_blank" rel="noopener noreferrer" className="wiki-link">
                      {partner.website.replace(/https?:\/\//, '')}
                    </a>
                  </div>
                )}
              </div>

              <Link 
                to={`/partners/${partner.slug}`}
                className="text-primary hover:text-primary-dark font-medium text-sm transition-colors inline-block pt-1"
              >
                View details →
              </Link>
            </article>
          ))}
        </div>
      )}
    </div>
  );
};