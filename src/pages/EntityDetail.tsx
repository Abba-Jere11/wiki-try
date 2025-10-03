import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { toast } from "sonner";
import {
  ArrowLeft,
  Building,
  MapPin,
  Users,
  Calendar,
  Mail,
  Phone,
} from "lucide-react";
import { WikiLinkParser } from "@/components/wiki/WikiLinkParser";

interface ContentSection {
  title: string;
  content: string;
}

interface Department {
  name: string;
  head?: string;
}

interface Entity {
  id: string;
  name: string;
  type: string;
  description?: string;
  location?: string;
  address?: string;
  contact_email?: string;
  contact_phone?: string;
  head_person?: string;
  established_date?: string;
  employee_count: number;
  content_sections: ContentSection[];
  departments?: Department[];
}

export const EntityDetail = () => {
  const { slug } = useParams();
  const navigate = useNavigate();
  const [entity, setEntity] = useState<Entity | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (slug) {
      fetchEntity();
    }
  }, [slug]);

  const fetchEntity = async () => {
    try {
      const { data, error } = await supabase
        .from("entities")
        .select("*")
        .eq("slug", slug)
        .maybeSingle();

      if (error) throw error;
      setEntity(
        data
          ? {
              ...data,
              content_sections: Array.isArray(data.content_sections)
                ? (data.content_sections as ContentSection[])
                : [],
              departments: Array.isArray(data.departments)
                ? (data.departments as Department[])
                : [],
            }
          : null
      );
    } catch (error) {
      toast.error("Failed to load entity data");
    } finally {
      setLoading(false);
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

  if (!entity) {
    return (
      <div className="container mx-auto px-4 py-8 text-center">
        <h1 className="text-2xl font-bold mb-4">Entity Not Found</h1>
        <p className="text-muted-foreground mb-6">
          The requested entity could not be found.
        </p>
        <Button onClick={() => navigate("/entities")}>
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back to Entities
        </Button>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Breadcrumb */}
      <div className="mb-6 text-sm text-muted-foreground">
        <span
          onClick={() => navigate("/entities")}
          className="cursor-pointer hover:underline"
        >
          Entities
        </span>{" "}
        / <span className="text-foreground">{entity.name}</span>
      </div>

      {/* Header - Full Width */}
      <div className="mb-8">
        <h1 className="text-4xl font-bold mb-3">{entity.name}</h1>
        <div className="flex flex-wrap gap-2">
          <span className="bg-primary/10 text-primary px-3 py-1 rounded-md text-sm">
            {entity.type}
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Main content */}
        <div className="order-2 lg:order-1 lg:col-span-3 space-y-8">
  {/* Overview */}
  {entity.description && (
    <section className="space-y-3">
      <h2 className="text-2xl font-semibold">Overview</h2>
      <div className="prose prose-sm max-w-none dark:prose-invert text-muted-foreground leading-relaxed">
        {entity.description.split(/\n\s*\n/).map((para, i) => (
          <p key={i} className="mb-3">
            <WikiLinkParser text={para.trim()} />
          </p>
        ))}
      </div>
    </section>
  )}

  {/* Departments Section */}
{entity.departments && entity.departments.length > 0 && (
  <section className="space-y-3">
    <h2 className="text-lg font-semibold">Departments</h2>
    <ul className="list-disc list-inside space-y-2 text-sm">
      {entity.departments.map((dept, index) => (
        <li key={index}>
          <span className="font-medium">
            <WikiLinkParser text={dept.name} />
          </span>
          {dept.head && (
            <span className="text-muted-foreground ml-2">
              (Head: {dept.head})
            </span>
          )}
        </li>
      ))}
    </ul>
  </section>
)}



  {/* Custom Content Sections */}
  {entity.content_sections && entity.content_sections.length > 0 && (
    <div className="space-y-8">
      {entity.content_sections.map((section, index) => (
        <section key={index} className="space-y-3">
          <h2 className="text-2xl font-semibold">{section.title}</h2>
          <div className="prose prose-sm max-w-none dark:prose-invert">
            {section.content.split(/\n\s*\n/).map((paragraph, pIndex) => (
              <p
                key={pIndex}
                className="mb-3 text-muted-foreground leading-relaxed"
              >
                <WikiLinkParser text={paragraph.trim()} />
              </p>
            ))}
          </div>
        </section>
      ))}
    </div>
  )}

  {/* Footer */}
  <div className="mt-12 text-sm text-muted-foreground border-t pt-4">
    <p>This page is part of Thinklab Wiki.</p>
    <p>Content may be updated collaboratively by authorized staff.</p>
  </div>
</div>


        {/* Sidebar (infobox) */}
        <div className="order-1 lg:order-2 space-y-2">
          <div className="bg-muted/30 rounded-lg p-6 space-y-4">
            <div className="text-center">
              <div className="w-20 h-20 mx-auto rounded-lg bg-muted border border-border flex items-center justify-center">
                <Building className="w-10 h-10 text-muted-foreground" />
              </div>
            </div>

            <div className="space-y-3 text-sm">
              {entity.location && (
                <div className="flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-muted-foreground" />
                  <span>{entity.location}</span>
                </div>
              )}

              {entity.employee_count > 0 && (
                <div className="flex items-center gap-2">
                  <Users className="w-4 h-4 text-muted-foreground" />
                  <span>{entity.employee_count} employees</span>
                </div>
              )}

              {entity.established_date && (
                <div className="flex items-center gap-2">
                  <Calendar className="w-4 h-4 text-muted-foreground" />
                  <span>
                    Established{" "}
                    {new Date(entity.established_date).toLocaleDateString()}
                  </span>
                </div>
              )}

              {entity.head_person && (
                <div className="flex items-center gap-2">
                  <Users className="w-4 h-4 text-muted-foreground" />
                  <span>Head: {entity.head_person}</span>
                </div>
              )}

              {entity.contact_email && (
                <div className="flex items-center gap-2">
                  <Mail className="w-4 h-4 text-muted-foreground" />
                  <a
                    href={`mailto:${entity.contact_email}`}
                    className="text-primary hover:underline"
                  >
                    {entity.contact_email}
                  </a>
                </div>
              )}

              {entity.contact_phone && (
                <div className="flex items-center gap-2">
                  <Phone className="w-4 h-4 text-muted-foreground" />
                  <span>{entity.contact_phone}</span>
                </div>
              )}

              {/* Departments count in sidebar */}
              {entity.departments && entity.departments.length > 0 && (
                <div className="flex items-center gap-2 pt-2 border-t">
                  <Building className="w-4 h-4 text-muted-foreground" />
                  <span>{entity.departments.length} Department{entity.departments.length !== 1 ? 's' : ''}</span>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};