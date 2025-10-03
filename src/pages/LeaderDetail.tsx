import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { UserCircle, ChevronDown, ChevronRight } from 'lucide-react';
import { supabase } from '@/integrations/supabase/client';
import { useToast } from '@/hooks/use-toast';
import { WikiLinkParser } from '@/components/wiki/WikiLinkParser';

interface Leader {
  id: string;
  name: string;
  title: string;
  bio?: any;
  email?: string;
  website?: string;
  phone?: string;
  image?: string;
  slug: string;
  sort_order: number;
}

export const LeaderDetail = () => {
  const { slug } = useParams();
  const [leader, setLeader] = useState<Leader | null>(null);
  const [loading, setLoading] = useState(true);
  const { toast } = useToast();
  const [openSections, setOpenSections] = useState<Record<string, boolean>>({
    Biography: true,
  });

  useEffect(() => {
    if (slug) fetchLeaderData();
  }, [slug]);

  const fetchLeaderData = async () => {
    try {
      const { data, error } = await supabase
        .from('leaders')
        .select('*')
        .eq('slug', slug)
        .maybeSingle();

      if (error) throw error;
      setLeader(data);
    } catch {
      toast({
        title: 'Error',
        description: 'Failed to load leader data',
        variant: 'destructive',
      });
    } finally {
      setLoading(false);
    }
  };

  const parseBioToSections = (raw: any): Record<string, string> => {
    if (!raw) return {};
    if (typeof raw === 'object') return raw;
    if (typeof raw === 'string') {
      try {
        return JSON.parse(raw);
      } catch {
        return { Biography: raw };
      }
    }
    return {};
  };

  const slugify = (s: string) =>
    s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');

  const toggleSection = (key: string) => {
    setOpenSections((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  if (loading)
    return <div className="max-w-6xl mx-auto px-4 py-6 text-sm">Loading...</div>;
  if (!leader)
    return (
      <div className="max-w-6xl mx-auto px-4 py-6 text-sm">Leader not found</div>
    );

  const sections = parseBioToSections(leader.bio);
  const headerEssay = sections.Header || sections.Intro || sections.Summary || '';
  const orderedSections = Object.entries(sections).filter(
    ([k]) => !['header', 'intro', 'summary'].includes(k.toLowerCase())
  );

  // Infobox
  const InfoBox = () => (
    <aside className="w-full lg:w-72 shrink-0 border border-gray-300 bg-white text-xs self-start mb-6 lg:mb-0">
      <div className="p-3 text-center border-b border-gray-300">
        {leader.image ? (
          <img
            src={leader.image}
            alt={leader.name}
            className="w-32 h-32 object-cover mx-auto mb-2"
          />
        ) : (
          <div className="w-24 h-24 mx-auto mb-2 flex items-center justify-center bg-gray-200">
            <UserCircle className="w-12 h-12 text-gray-500" />
          </div>
        )}
        <strong className="block text-base">{leader.name}</strong>
        <p className="text-red-600 font-medium">{leader.title}</p>
      </div>
      <table className="w-full text-left">
        <tbody>
          {leader.email && (
            <tr>
              <th className="p-2 w-24 font-semibold">Email</th>
              <td className="p-2">
                <a
                  href={`mailto:${leader.email}`}
                  className="text-red-600 hover:underline"
                >
                  {leader.email}
                </a>
              </td>
            </tr>
          )}
          {leader.phone && (
            <tr>
              <th className="p-2">Phone</th>
              <td className="p-2">{leader.phone}</td>
            </tr>
          )}
          {leader.website && (
  <tr>
    <th className="p-2">Website</th>
    <td className="p-2">
      <a
        href={
          leader.website.startsWith('http')
            ? leader.website
            : `https://${leader.website}`
        }
        target="_blank"
        rel="noopener noreferrer"
        className="text-red-600 hover:underline"
      >
        {leader.website.replace(/^https?:\/\//, '')}
      </a>
    </td>
  </tr>
)}

        </tbody>
      </table>
    </aside>
  );

  return (
    <div className="flex flex-col min-h-screen text-sm leading-relaxed">
      <div className="max-w-6xl mx-auto px-4 py-6 flex flex-col lg:flex-row gap-8 flex-1">
        {/* Main article */}
        <main className="flex-1 min-w-0">
          <nav className="text-xs text-gray-500 mb-2">
            <Link to="/leadership" className="text-red-600 hover:underline">
              Executive Leadership
            </Link>{' '}
            / <span className="text-gray-800">{leader.name}</span>
          </nav>

          <h1 className="text-2xl font-bold mb-1">{leader.name}</h1>
          <p className="text-base text-red-600 font-medium mb-4">{leader.title}</p>

          {/* Mobile: InfoBox under header */}
          <div className="block lg:hidden">
            <InfoBox />
          </div>

          {/* Lead essay */}
          {headerEssay && (
            <div className="mb-6 text-base space-y-3 text-gray-700">
              {headerEssay.split(/\n\s*\n/).map((para, i) => (
                <p key={i} className="mb-2 last:mb-0">
                  <WikiLinkParser text={para.trim()} />
                </p>
              ))}
            </div>
          )}

          {/* Sections */}
          {orderedSections.map(([title, content]) =>
            content ? (
              <section key={title} id={slugify(title)} className="mb-6">
                <button
                  onClick={() => toggleSection(title)}
                  className="flex items-center text-base font-semibold border-b border-gray-200 mb-2 pb-1 w-full text-left text-red-600"
                >
                  {openSections[title] ? (
                    <ChevronDown className="w-4 h-4 mr-2" />
                  ) : (
                    <ChevronRight className="w-4 h-4 mr-2" />
                  )}
                  {title}
                </button>
                {openSections[title] && (
                  <div className="space-y-2 text-gray-700">
                    {content.split(/\n\s*\n/).map((para, i) => (
                      <p key={i} className="mb-2 last:mb-0">
                        <WikiLinkParser text={para.trim()} />
                      </p>
                    ))}
                  </div>
                )}
              </section>
            ) : null
          )}
        </main>

        {/* Desktop InfoBox */}
        <div className="hidden lg:block">
          <InfoBox />
        </div>
      </div>

      {/* Footer */}
      <footer className="mt-6 border-t border-gray-300 bg-gray-50 text-xs text-gray-600 px-4 py-4">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row justify-between gap-3">
          <div className="space-y-1">
            <p>
              This page is part of the{' '}
              <Link to="/" className="text-red-600 hover:underline font-medium">
                Thinklab Wiki
              </Link>
              , the internal knowledge base of{' '}
              <a
                href="https://thinklabgroup.com.ng"
                target="_blank"
                rel="noreferrer"
                className="text-red-600 hover:underline"
              >
                Thinklab Group
              </a>
              .
            </p>
            <p>Content may be updated collaboratively by authorized staff.</p>
            <p className="italic">Last updated: {new Date().toLocaleDateString()}</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link to="/leadership" className="text-red-600 hover:underline">
              Executive Leadership
            </Link>
            <Link to="/employees" className="text-red-600 hover:underline">
              Employee Directory
            </Link>
            <Link to="/departments" className="text-red-600 hover:underline">
              Departments
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
};
