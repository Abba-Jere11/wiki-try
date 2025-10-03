import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import {
  Building,
  Mail,
  Phone,
  ChevronDown,
  ChevronRight,
} from 'lucide-react';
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
  updated_at?: string;
}

interface Employee {
  id: string;
  name: string;
  role: string;
  email: string;
  phone?: string;
  bio?: string;
  slug: string;
}

export const DepartmentDetail = () => {
  const { slug } = useParams();
  const [department, setDepartment] = useState<Department | null>(null);
  const [employees, setEmployees] = useState<Employee[]>([]);
  const [loading, setLoading] = useState(true);
  const { user } = useAuth();
  const { toast } = useToast();
  const [openSections, setOpenSections] = useState<Record<string, boolean>>({
    Overview: true,
  });

  useEffect(() => {
    if (slug) fetchDepartmentData();
  }, [slug]);

  const fetchDepartmentData = async () => {
    try {
      const { data: deptData, error: deptError } = await supabase
        .from('departments')
        .select('*')
        .eq('slug', slug)
        .maybeSingle();

      if (deptError) throw deptError;
      if (!deptData) {
        setDepartment(null);
        setLoading(false);
        return;
      }

      setDepartment(deptData);

      const { data: empData, error: empError } = await supabase
        .from('employees')
        .select('*')
        .eq('department_id', deptData.id)
        .order('name');

      if (empError) throw empError;
      setEmployees(empData || []);
    } catch {
      toast({
        title: 'Error',
        description: 'Failed to load department data',
        variant: 'destructive',
      });
    } finally {
      setLoading(false);
    }
  };

  const toggleSection = (key: string) => {
    setOpenSections((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const slugify = (s: string) =>
    s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');

  if (loading)
    return <div className="max-w-6xl mx-auto px-4 py-6">Loading...</div>;
  if (!department)
    return (
      <div className="max-w-6xl mx-auto px-4 py-6">Department not found</div>
    );

  // Infobox component
  const InfoBox = () => (
    <aside className="w-full lg:w-72 shrink-0 border border-gray-300 bg-white text-xs self-start mb-4 lg:mb-0">
      <div className="p-2 text-center border-b border-gray-300">
        <Building className="w-12 h-12 mx-auto text-red-600 mb-1" />
        <strong className="block text-base">{department.name}</strong>
      </div>
      <table className="w-full text-left text-xs">
        <tbody>
          {department.head && (
            <tr>
              <th className="p-2 w-24 font-semibold">Head</th>
              <td className="p-2">{department.head}</td>
            </tr>
          )}
          <tr>
            <th className="p-2">Employees</th>
            <td className="p-2">{department.employee_count}</td>
          </tr>
          {department.location && (
            <tr>
              <th className="p-2">Location</th>
              <td className="p-2">{department.location}</td>
            </tr>
          )}
        </tbody>
      </table>
    </aside>
  );

  return (
    <div className="flex flex-col min-h-screen text-[0.9rem] leading-relaxed">
      <div className="max-w-6xl mx-auto px-4 py-6 flex flex-col lg:flex-row gap-8 flex-1">
        {/* Main article */}
        <main className="flex-1 min-w-0">
          <nav className="text-xs text-gray-500 mb-2">
            <Link to="/departments" className="text-red-600 hover:underline">
              Departments
            </Link>{' '}
            / <span className="text-gray-800">{department.name}</span>
          </nav>

          <h1 className="text-2xl font-bold mb-2">{department.name}</h1>

          {/* Mobile: infobox directly under header */}
          <div className="block lg:hidden">
            <InfoBox />
          </div>

          {/* Lead essay */}
          {department.description && (
            <div className="mb-4 text-base space-y-2 text-gray-700">
              <WikiLinkParser text={department.description.split('\n\n')[0]} />
            </div>
          )}

          {/* Sections */}
          <section className="mb-4">
            <button
              onClick={() => toggleSection('Overview')}
              className="flex items-center text-lg font-semibold border-b border-gray-200 mb-2 pb-1 w-full text-left text-red-600"
            >
              {openSections['Overview'] ? (
                <ChevronDown className="w-4 h-4 mr-2" />
              ) : (
                <ChevronRight className="w-4 h-4 mr-2" />
              )}
              Department Overview
            </button>
            {openSections['Overview'] && (
              <div className="space-y-2 text-gray-700 text-sm">
                {department.description
                  ?.split('\n\n')
                  .slice(1)
                  .map((para, i) => (
                    <p key={i}>
                      <WikiLinkParser text={para} />
                    </p>
                  ))}
              </div>
            )}
          </section>

          <section className="mb-4">
            <button
              onClick={() => toggleSection('Team')}
              className="flex items-center text-lg font-semibold border-b border-gray-200 mb-2 pb-1 w-full text-left text-red-600"
            >
              {openSections['Team'] ? (
                <ChevronDown className="w-4 h-4 mr-2" />
              ) : (
                <ChevronRight className="w-4 h-4 mr-2" />
              )}
              Team Members
            </button>
            {openSections['Team'] && (
              <div className="space-y-4">
                {employees.length > 0 ? (
                  employees.map((employee) => (
                    <article
                      key={employee.id}
                      className="border-b border-border pb-3 last:border-b-0"
                    >
                      <h3 className="text-base font-semibold text-foreground">
                        <Link
                          to={`/employees/${employee.slug}`}
                          className="text-red-600 hover:underline"
                        >
                          {employee.name}
                        </Link>
                      </h3>
                      <div className="text-red-600 font-medium text-sm mb-1">
                        {employee.role}
                      </div>
                      <div className="flex flex-wrap items-center gap-3 text-xs text-muted-foreground mb-1">
                        <div className="flex items-center space-x-1">
                          <Mail className="w-3 h-3" />
                          <a
                            href={`mailto:${employee.email}`}
                            className="text-red-600 hover:underline"
                          >
                            {employee.email}
                          </a>
                        </div>
                        {employee.phone && (
                          <div className="flex items-center space-x-1">
                            <Phone className="w-3 h-3" />
                            <span>{employee.phone}</span>
                          </div>
                        )}
                      </div>
                    </article>
                  ))
                ) : (
                  <p className="text-gray-500 italic text-sm">
                    No team members listed for this department.
                  </p>
                )}
              </div>
            )}
          </section>

          <section className="mb-4">
            <button
              onClick={() => toggleSection('Stats')}
              className="flex items-center text-lg font-semibold border-b border-gray-200 mb-2 pb-1 w-full text-left text-red-600"
            >
              {openSections['Stats'] ? (
                <ChevronDown className="w-4 h-4 mr-2" />
              ) : (
                <ChevronRight className="w-4 h-4 mr-2" />
              )}
              Department Statistics
            </button>
            {openSections['Stats'] && (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-center text-sm">
                <div>
                  <div className="text-xl font-bold text-red-600">
                    {employees.length}
                  </div>
                  <div className="text-gray-600">Listed Members</div>
                </div>
                <div>
                  <div className="text-xl font-bold text-red-600">
                    {department.employee_count}
                  </div>
                  <div className="text-gray-600">Total Employees</div>
                </div>
                <div>
                  <div className="text-xl font-bold text-red-600">
                    {new Date().getFullYear() - 2015}
                  </div>
                  <div className="text-gray-600">Years Established</div>
                </div>
              </div>
            )}
          </section>
        </main>

        {/* Desktop infobox */}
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
            <p className="italic">
              Last updated:{' '}
              {department.updated_at
                ? new Date(department.updated_at).toLocaleDateString('en-US', {
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric',
                  })
                : 'N/A'}
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link to="/departments" className="text-red-600 hover:underline">
              All Departments
            </Link>
            <Link to="/employees" className="text-red-600 hover:underline">
              Employee Directory
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
};
