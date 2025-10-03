import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import {
  Building,
  User,
  UserCircle,
  Mail,
  ChevronDown,
  ChevronRight,
  Plus,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/useAuth";
import { useToast } from "@/hooks/use-toast";

interface Employee {
  id: string;
  name: string;
  role: string;
  department: string;
  department_id?: string;
  email: string;
  phone?: string;
  bio?: string;
  start_date?: string;
  location?: string;
  image?: string;
  slug: string;
}

interface Department {
  id: string;
  name: string;
  slug: string;
}

export const Employees = () => {
  const [employees, setEmployees] = useState<Employee[]>([]);
  const [departments, setDepartments] = useState<Department[]>([]);
  const [loading, setLoading] = useState(true);
  const [openDepartments, setOpenDepartments] = useState<
    Record<string, boolean>
  >({});
  const { user } = useAuth();
  const { toast } = useToast();

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [employeesRes, departmentsRes] = await Promise.all([
        supabase.from("employees").select("*").order("name"),
        supabase.from("departments").select("id, name, slug").order("name"),
      ]);

      if (employeesRes.error) throw employeesRes.error;
      if (departmentsRes.error) throw departmentsRes.error;

      const sortedDepts = (departmentsRes.data || []).sort((a, b) =>
        a.name.localeCompare(b.name)
      );

      setEmployees(employeesRes.data || []);
      setDepartments(sortedDepts);

      // Initialize collapsible state (all closed by default)
      const initOpen: Record<string, boolean> = {};
      sortedDepts.forEach((d) => (initOpen[d.name] = false));
      setOpenDepartments(initOpen);
    } catch (error: any) {
      toast({
        title: "Error",
        description: "Failed to load employee data",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  const toggleDepartment = (deptName: string) => {
    setOpenDepartments((prev) => ({
      ...prev,
      [deptName]: !prev[deptName],
    }));
  };

  // Group employees by department
  const employeesByDepartment = employees.reduce((acc, employee) => {
    const dept = employee.department;
    if (!acc[dept]) acc[dept] = [];
    acc[dept].push(employee);
    return acc;
  }, {} as Record<string, Employee[]>);

  if (loading) {
    return (
      <div className="max-w-6xl mx-auto space-y-8">
        <div className="animate-pulse space-y-8">
          <div className="h-32 bg-muted/30 rounded-lg"></div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[1, 2, 3, 4].map((i) => (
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
          <h1 className="text-3xl md:text-4xl font-bold text-foreground">
            Explore Our Family
          </h1>
          {user && (
            <Link to="/admin/add-employee">
              <Button className="flex items-center space-x-2">
                <Plus className="w-4 h-4" />
                <span>Add Employee</span>
              </Button>
            </Link>
          )}
        </div>
      </section>

      {employees.length === 0 ? (
        <div className="text-center py-12 text-muted-foreground">
          <User className="w-12 h-12 mx-auto mb-4 opacity-50" />
          <p className="text-lg mb-2">No employees found</p>
          {user && (
            <Link to="/admin/add-employee">
              <Button variant="outline">Add First Employee</Button>
            </Link>
          )}
        </div>
      ) : (
        <>
          {/* Employees grouped by Department */}
          <section className="space-y-6">
            {departments.map((department) => {
              const deptEmployees = employeesByDepartment[department.name] || [];
              const isOpen = openDepartments[department.name];

              return (
                <div key={department.id} className="border rounded-lg">
                  {/* Collapsible Header */}
                  <div
                    className="flex justify-between items-center p-4 cursor-pointer hover:bg-muted/30"
                    onClick={() => toggleDepartment(department.name)}
                  >
                    <div className="flex items-center space-x-2">
                      {isOpen ? (
                        <ChevronDown className="w-4 h-4 text-muted-foreground" />
                      ) : (
                        <ChevronRight className="w-4 h-4 text-muted-foreground" />
                      )}
                      <Building className="w-5 h-5 text-primary" />
                      <Link
                        to={`/departments/${department.slug}`}
                        className="hover:text-primary-dark"
                        onClick={(e) => e.stopPropagation()}
                      >
                        {department.name}
                      </Link>
                      <span className="text-xs text-muted-foreground italic ml-1">
                        (tap to expand)
                      </span>
                    </div>
                    <span className="text-xs text-muted-foreground">
                      {deptEmployees.length} member
                      {deptEmployees.length !== 1 ? "s" : ""}
                    </span>
                  </div>

                  {/* Collapsible Employee List */}
                  {isOpen && (
                    <div className="p-4 border-t space-y-4">
                      {deptEmployees.length > 0 ? (
                        deptEmployees.map((employee) => (
                          <article
                            key={employee.id}
                            className="flex items-start space-x-4 p-3 bg-muted/20 rounded-lg"
                          >
                            {/* Profile Picture */}
                            <div className="flex-shrink-0">
                              {employee.image ? (
                                <img
                                  src={employee.image}
                                  alt={`${employee.name}'s profile`}
                                  className="w-12 h-12 rounded-full object-cover border border-border"
                                />
                              ) : (
                                <div className="w-12 h-12 rounded-full bg-muted border border-border flex items-center justify-center">
                                  <UserCircle className="w-6 h-6 text-muted-foreground" />
                                </div>
                              )}
                            </div>

                            {/* Employee Info */}
                            <div className="flex-1 min-w-0">
                              <h3 className="text-base font-semibold text-foreground">
                                <Link
                                  to={`/employees/${employee.slug}`}
                                  className="hover:text-primary-dark"
                                >
                                  {employee.name}
                                </Link>
                              </h3>
                              <div className="text-sm text-primary font-medium">
                                {employee.role}
                              </div>
                              <div className="flex items-center space-x-2 text-xs text-muted-foreground mt-1">
                                <Mail className="w-3 h-3" />
                                <a
                                  href={`mailto:${employee.email}`}
                                  className="hover:text-primary"
                                >
                                  {employee.email}
                                </a>
                              </div>
                            </div>
                          </article>
                        ))
                      ) : (
                        <p className="text-sm text-muted-foreground italic">
                          No employees listed in this department.
                        </p>
                      )}
                    </div>
                  )}
                </div>
              );
            })}
          </section>
        </>
      )}
      {/* Stats Section */}
<section className="bg-muted/30 rounded-lg p-6 mt-6">
  <div className="grid grid-cols-1 md:grid-cols-4 gap-4 text-center">
    <div className="space-y-1">
      <div className="text-2xl font-bold text-primary">{employees.length}</div>
      <div className="text-sm text-muted-foreground">Listed Employees</div>
    </div>
    <div className="space-y-1">
      <div className="text-2xl font-bold text-primary">
        {Object.keys(employeesByDepartment).length}
      </div>
      <div className="text-sm text-muted-foreground">Departments</div>
    </div>
    <div className="space-y-1">
      <div className="text-2xl font-bold text-primary">
        {
          employees.filter(
            (emp) =>
              emp.role.toLowerCase().includes("director") ||
              emp.role.toLowerCase().includes("head") ||
              emp.role.toLowerCase().includes("chief") ||
              emp.role.toLowerCase().includes("manager")
          ).length
        }
      </div>
      <div className="text-sm text-muted-foreground">Leadership Roles</div>
    </div>
    <div className="space-y-1">
      <div className="text-2xl font-bold text-primary">{departments.length}</div>
      <div className="text-sm text-muted-foreground">Active Departments</div>
    </div>
  </div>
</section>

{/* Quick Navigation */}
<section className="bg-muted/30 rounded-lg p-6 space-y-4 mt-6">
  <h2 className="text-xl font-semibold text-foreground">Quick Navigation</h2>
  <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
    {departments.map((dept) => (
      <Link
        key={dept.id}
        to={`/departments/${dept.slug}`}
        className="text-sm text-primary hover:bg-muted p-2 rounded-md transition-colors"
      >
        {dept.name}
      </Link>
    ))}
  </div>
</section>

    </div>
  );
};
