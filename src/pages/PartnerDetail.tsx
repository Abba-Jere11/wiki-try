import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { toast } from "sonner";
import {
  ArrowLeft,
  Building,
  Globe,
  Mail,
  Phone,
  Calendar,
  Badge,
} from "lucide-react";
import { WikiLinkParser } from "@/components/wiki/WikiLinkParser";

interface ContentSection {
  id: string;
  title: string;
  content: string;
}

interface Partner {
  id: string;
  name: string;
  type?: string;
  category?: string;
  status?: string;
  description?: string;
  logo?: string;
  website?: string;
  contact_email?: string;
  contact_phone?: string;
  partnership_type?: string;
  partnership_date?: string;
  content_sections: ContentSection[];
}

export const PartnerDetail = () => {
  const { slug } = useParams();
  const navigate = useNavigate();
  const [partner, setPartner] = useState<Partner | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (slug) {
      fetchPartner();
    }
  }, [slug]);

  const fetchPartner = async () => {
    try {
      const { data, error } = await supabase
        .from("partners")
        .select("*")
        .eq("slug", slug)
        .maybeSingle();

      if (error) throw error;

      if (data) {
        setPartner({
          ...data,
          content_sections: Array.isArray(data.content_sections)
            ? (data.content_sections as ContentSection[])
            : [],
        });
      } else {
        setPartner(null);
      }
    } catch (error) {
      toast.error("Failed to load partner data");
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

  if (!partner) {
    return (
      <div className="container mx-auto px-4 py-8 text-center">
        <h1 className="text-2xl font-bold mb-4">Partner Not Found</h1>
        <p className="text-muted-foreground mb-6">
          The requested partner could not be found.
        </p>
        <Button onClick={() => navigate("/partners")}>
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back to Partners
        </Button>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-6 text-sm text-muted-foreground">
        <span
          onClick={() => navigate("/partners")}
          className="cursor-pointer hover:underline"
        >
          Partners
        </span>{" "}
        / <span className="text-foreground">{partner.name}</span>
      </div>

      {/* Header - Full Width */}
      <div className="mb-8">
        <h1 className="text-4xl font-bold mb-2">{partner.name}</h1>
        <div className="flex flex-wrap gap-2 mb-4">
          {partner.type && (
            <span className="bg-primary/10 text-primary px-3 py-1 rounded-md text-sm">
              {partner.type}
            </span>
          )}
          {partner.partnership_type && (
            <span className="bg-secondary/10 text-secondary px-3 py-1 rounded-md text-sm">
              {partner.partnership_type}
            </span>
          )}
          {partner.status && (
            <span
              className={`px-3 py-1 rounded-md text-sm ${
                partner.status === "active"
                  ? "bg-green-100 text-green-700"
                  : "bg-gray-100 text-gray-700"
              }`}
            >
              {partner.status}
            </span>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Main Content */}
       <div className="lg:col-span-3 space-y-8 order-2 lg:order-1">
  {/* Description */}
  {partner.description && (
    <section className="space-y-4">
      <h2 className="text-2xl font-semibold">Overview</h2>
      <div className="prose prose-sm max-w-none dark:prose-invert text-muted-foreground leading-relaxed">
        {partner.description.split(/\n\s*\n/).map((para, i) => (
          <p key={i} className="mb-4">
            <WikiLinkParser text={para.trim()} />
          </p>
        ))}
      </div>
    </section>
  )}

  {/* Dynamic Content Sections */}
  {partner.content_sections && partner.content_sections.length > 0 && (
    <div className="space-y-8">
      {partner.content_sections.map((section) => (
        <section key={section.id} className="space-y-4">
          <h2 className="text-2xl font-semibold">{section.title}</h2>
          <div className="prose prose-sm max-w-none dark:prose-invert">
            {section.content.split(/\n\s*\n/).map((paragraph, pIndex) => (
              <p
                key={pIndex}
                className="mb-4 text-muted-foreground leading-relaxed"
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


        {/* Sidebar */}
        <div className="space-y-6 order-1 lg:order-2">
          <div className="bg-muted/30 rounded-lg p-6 space-y-4">
            {partner.logo && (
              <div className="text-center">
                <img
                  src={partner.logo}
                  alt={`${partner.name} logo`}
                  className="w-24 h-24 mx-auto rounded-lg object-cover border-2 border-border"
                />
              </div>
            )}

            <div className="space-y-3 text-sm">
              {partner.type && (
                <div className="flex items-center space-x-2">
                  <Building className="w-4 h-4 text-muted-foreground" />
                  <span className="font-medium">Type:</span>
                  <span>{partner.type}</span>
                </div>
              )}

              {partner.partnership_type && (
                <div className="flex items-center space-x-2">
                  <Badge className="w-4 h-4 text-muted-foreground" />
                  <span className="font-medium">Partnership:</span>
                  <span>{partner.partnership_type}</span>
                </div>
              )}

              {partner.partnership_date && (
                <div className="flex items-center space-x-2">
                  <Calendar className="w-4 h-4 text-muted-foreground" />
                  <span className="font-medium">Since:</span>
                  <span>
                    {new Date(partner.partnership_date).toLocaleDateString()}
                  </span>
                </div>
              )}

              {partner.contact_email && (
                <div className="flex items-center space-x-2">
                  <Mail className="w-4 h-4 text-muted-foreground" />
                  <a
                    href={`mailto:${partner.contact_email}`}
                    className="text-primary hover:underline"
                  >
                    {partner.contact_email}
                  </a>
                </div>
              )}

              {partner.contact_phone && (
                <div className="flex items-center space-x-2">
                  <Phone className="w-4 h-4 text-muted-foreground" />
                  <span>{partner.contact_phone}</span>
                </div>
              )}

              {partner.website && (
                <div className="flex items-center space-x-2">
                  <Globe className="w-4 h-4 text-muted-foreground" />
                  <a
                    href={partner.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-primary hover:underline"
                  >
                    Visit Website
                  </a>
                </div>
              )}
            </div>
          </div>

          <div className="space-y-3">
          </div>
        </div>
      </div>
    </div>
  );
};