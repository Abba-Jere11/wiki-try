// import { useState, useEffect } from 'react';
// import { Link } from 'react-router-dom';
// import { Building, Users, FileText, Calendar, ChevronLeft, ChevronRight, BarChart3, PlusCircle, UserPlus, BookOpen, Crown } from 'lucide-react';
// import { Button } from '@/components/ui/button';
// import { supabase } from '@/integrations/supabase/client';
// import { useAuth } from '@/hooks/useAuth';

// export const WikiSidebar = () => {
//   const [isCollapsed, setIsCollapsed] = useState(false);
//   const [recentArticles, setRecentArticles] = useState<any[]>([]);
//   const [topDepartments, setTopDepartments] = useState<any[]>([]);
//   const [stats, setStats] = useState({
//     departmentCount: 0,
//     employeeCount: 0,
//     articleCount: 0
//   });
//   const { user } = useAuth();

//   useEffect(() => {
//     fetchSidebarData();
//   }, []);

//   const fetchSidebarData = async () => {
//     try {
//       // Fetch recent articles
//       const { data: articles } = await supabase
//         .from('articles')
//         .select('id, title, slug, published_date')
//         .order('published_date', { ascending: false })
//         .limit(3);

//       // Fetch top departments
//       const { data: departments } = await supabase
//         .from('departments')
//         .select('id, name, slug')
//         .order('employee_count', { ascending: false })
//         .limit(4);

//       // Fetch counts for stats
//       const [
//         { count: departmentCount },
//         { count: employeeCount },
//         { count: articleCount }
//       ] = await Promise.all([
//         supabase.from('departments').select('*', { count: 'exact', head: true }),
//         supabase.from('employees').select('*', { count: 'exact', head: true }),
//         supabase.from('articles').select('*', { count: 'exact', head: true })
//       ]);

//       setRecentArticles(articles || []);
//       setTopDepartments(departments || []);
//       setStats({
//         departmentCount: departmentCount || 0,
//         employeeCount: employeeCount || 0,
//         articleCount: articleCount || 0
//       });
//     } catch (error) {
//       console.error('Error fetching sidebar data:', error);
//     }
//   };

//   const sidebarWidth = isCollapsed ? 'w-16' : 'w-64';

//   return (
//     <aside className={`${sidebarWidth} transition-all duration-300 bg-muted/30 border-r border-border min-h-screen hidden md:flex flex-col`}>
//       {/* Header with collapse button */}
//       <div className="p-4 border-b border-border flex items-center justify-between">
//         {!isCollapsed && (
//           <h2 className="text-sm font-semibold text-foreground">Quick Access</h2>
//         )}
//         <Button
//           variant="ghost"
//           size="sm"
//           onClick={() => setIsCollapsed(!isCollapsed)}
//           className="flex-shrink-0 w-8 h-8 p-0"
//         >
//           {isCollapsed ? (
//             <ChevronRight className="w-4 h-4" />
//           ) : (
//             <ChevronLeft className="w-4 h-4" />
//           )}
//         </Button>
//       </div>

//       {/* Expanded content */}
//       {!isCollapsed && (
//         <div className="flex-1 overflow-y-auto p-4 space-y-6">
//           {/* Quick Actions */}
//           {user && (
//             <div className="space-y-2">
//               <h3 className="text-sm font-semibold text-foreground flex items-center space-x-2">
//                 <PlusCircle className="w-4 h-4" />
//                 <span>Quick Actions</span>
//               </h3>
//               <div className="space-y-1">
//                 <Link
//                   to="/admin/add-article"
//                   className="flex items-center space-x-2 p-2 text-sm text-muted-foreground hover:text-foreground hover:bg-muted rounded-md transition-colors"
//                 >
//                   <BookOpen className="w-4 h-4" />
//                   <span>New Article</span>
//                 </Link>
//                 <Link
//                   to="/admin/add-employee"
//                   className="flex items-center space-x-2 p-2 text-sm text-muted-foreground hover:text-foreground hover:bg-muted rounded-md transition-colors"
//                 >
//                   <UserPlus className="w-4 h-4" />
//                   <span>Add Employee</span>
//                 </Link>
//                 <Link
//                   to="/admin/add-department"
//                   className="flex items-center space-x-2 p-2 text-sm text-muted-foreground hover:text-foreground hover:bg-muted rounded-md transition-colors"
//                 >
//                   <Building className="w-4 h-4" />
//                   <span>Add Department</span>
//                 </Link>
//               </div>
//             </div>
//           )}

//           {/* Navigation Shortcuts */}
//           <div className="space-y-2">
//             <h3 className="text-sm font-semibold text-foreground">Navigation</h3>
//             <nav className="space-y-1">
//               <Link
//                 to="/departments"
//                 className="flex items-center space-x-2 p-2 text-sm text-muted-foreground hover:text-foreground hover:bg-muted rounded-md transition-colors"
//               >
//                 <Building className="w-4 h-4" />
//                 <span>All Departments</span>
//               </Link>
//               <Link
//                 to="/employees"
//                 className="flex items-center space-x-2 p-2 text-sm text-muted-foreground hover:text-foreground hover:bg-muted rounded-md transition-colors"
//               >
//                 <Users className="w-4 h-4" />
//                 <span>Employee Directory</span>
//               </Link>
//               <Link
//                 to="/leadership"
//                 className="flex items-center space-x-2 p-2 text-sm text-muted-foreground hover:text-foreground hover:bg-muted rounded-md transition-colors"
//               >
//                 <Crown className="w-4 h-4" />
//                 <span>Executive Leadership</span>
//               </Link>
//               <Link
//                 to="/articles"
//                 className="flex items-center space-x-2 p-2 text-sm text-muted-foreground hover:text-foreground hover:bg-muted rounded-md transition-colors"
//               >
//                 <FileText className="w-4 h-4" />
//                 <span>News & Articles</span>
//               </Link>
//             </nav>
//           </div>

//           {/* Recent Articles */}
//           <div className="space-y-2">
//             <h3 className="text-sm font-semibold text-foreground flex items-center space-x-2">
//               <Calendar className="w-4 h-4" />
//               <span>Recent Articles</span>
//             </h3>
//             <div className="space-y-1">
//               {recentArticles.map((article) => (
//                 <Link
//                   key={article.id}
//                   to={`/articles/${article.slug}`}
//                   className="block p-2 text-xs text-muted-foreground hover:text-foreground hover:bg-muted rounded-md transition-colors line-clamp-2"
//                 >
//                   {article.title}
//                 </Link>
//               ))}
//             </div>
//           </div>

//           {/* Quick Access Departments */}
//           <div className="space-y-2">
//             <h3 className="text-sm font-semibold text-foreground">Departments</h3>
//             <div className="space-y-1">
//               {topDepartments.map((dept) => (
//                 <Link
//                   key={dept.id}
//                   to={`/departments/${dept.slug}`}
//                   className="block p-2 text-xs text-muted-foreground hover:text-foreground hover:bg-muted rounded-md transition-colors"
//                 >
//                   {dept.name}
//                 </Link>
//               ))}
//             </div>
//           </div>

//           {/* Wiki Stats */}
//           <div className="space-y-2 pt-4 border-t border-border">
//             <h3 className="text-sm font-semibold text-foreground flex items-center space-x-2">
//               <BarChart3 className="w-4 h-4" />
//               <span>Statistics</span>
//             </h3>
//             <div className="space-y-1 text-xs text-muted-foreground">
//               <div className="flex justify-between">
//                 <span>Departments:</span>
//                 <span className="font-medium">{stats.departmentCount}</span>
//               </div>
//               <div className="flex justify-between">
//                 <span>Employees:</span>
//                 <span className="font-medium">{stats.employeeCount}</span>
//               </div>
//               <div className="flex justify-between">
//                 <span>Articles:</span>
//                 <span className="font-medium">{stats.articleCount}</span>
//               </div>
//             </div>
//           </div>
//         </div>
//       )}

//       {/* Collapsed state - just icon buttons */}
//       {isCollapsed && (
//         <div className="flex-1 p-2 space-y-2">
//           {user && (
//             <Button variant="ghost" size="sm" className="w-full p-2" title="Quick Actions">
//               <PlusCircle className="w-4 h-4" />
//             </Button>
//           )}
//           <Button variant="ghost" size="sm" className="w-full p-2" title="Navigation">
//             <Building className="w-4 h-4" />
//           </Button>
//           <Button variant="ghost" size="sm" className="w-full p-2" title="Recent">
//             <Calendar className="w-4 h-4" />
//           </Button>
//           <Button variant="ghost" size="sm" className="w-full p-2" title="Statistics">
//             <BarChart3 className="w-4 h-4" />
//           </Button>
//         </div>
//       )}
//     </aside>
//   );
// };