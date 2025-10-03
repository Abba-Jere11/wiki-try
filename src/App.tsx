import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AuthProvider } from "./hooks/useAuth";
import { Layout } from "./components/Layout";
import { Home } from "./pages/Home";
import { Departments } from "./pages/Departments";
import { DepartmentDetail } from "./pages/DepartmentDetail";
import { Employees } from "./pages/Employees";
import { EmployeeDetail } from "./pages/EmployeeDetail";
import { Leadership } from "./pages/Leadership";
import { LeaderDetail } from "./pages/LeaderDetail";
import { Articles } from "./pages/Articles";
import { ArticleDetail } from "./pages/ArticleDetail";
import { Auth } from "./pages/Auth";
import { AddDepartment } from "./pages/admin/AddDepartment";
import { AddEmployee } from "./pages/admin/AddEmployee";
import { AddLeader } from "./pages/admin/AddLeader";
import { AddArticle } from "./pages/admin/AddArticle";
import AdminDashboard from "./pages/admin/AdminDashboard";
import { RequestEmployee } from "./pages/RequestEmployee";
import RequestArticle from "./pages/RequestArticle";
import NotFound from "./pages/NotFound";
import Approvals from "./pages/admin/Approvals";
import { RequestPartner } from "./pages/RequestPartner";

import { Entities } from "./pages/Entities";
import { EntityDetail } from "./pages/EntityDetail";
import { RequestProject } from "./pages/RequestProject";
import { Projects } from "./pages/Projects";
import { ProjectDetail } from "./pages/ProjectDetail";
import { PartnerDetail } from "./pages/PartnerDetail";
import { RequestEntity } from "./pages/RequestEntity";
import { Partners } from "./pages/partners";



const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <AuthProvider>
          <Layout>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/departments" element={<Departments />} />
              <Route path="/departments/:slug" element={<DepartmentDetail />} />
              <Route path="/employees" element={<Employees />} />
              <Route path="/employees/:slug" element={<EmployeeDetail />} />
              <Route path="/leadership" element={<Leadership />} />
              <Route path="/leadership/:slug" element={<LeaderDetail />} />
              <Route path="/articles" element={<Articles />} />
              <Route path="/articles/:slug" element={<ArticleDetail />} />
              <Route path="/auth" element={<Auth />} />
              <Route path="/admin/add-department" element={<AddDepartment />} />
              <Route path="/admin/add-employee" element={<AddEmployee />} />
              <Route path="/admin/add-leader" element={<AddLeader />} />
              <Route path="/admin/add-article" element={<AddArticle />} />
              <Route path="/admin/approvals" element={<Approvals />} />
              <Route path="/admin/dashboard" element={<AdminDashboard />} />
              <Route path="/request/employee" element={<RequestEmployee />} />
              <Route path="/request/article" element={<RequestArticle />} />
              <Route path="/request-partner" element={<RequestPartner />} />
              <Route path="/partners" element={<Partners />} />
              <Route path="/partners/:slug" element={<PartnerDetail />} />
               <Route path="/request-entity" element={<RequestEntity />} />
               <Route path="/entities" element={<Entities />} />
              <Route path="/entities/:slug" element={<EntityDetail />} />
              <Route path="/request-project" element={<RequestProject />} />
              <Route path="/projects" element={<Projects />} />
              <Route path="/projects/:slug" element={<ProjectDetail />} />
              
              {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
              <Route path="*" element={<NotFound />} />
            </Routes>
          </Layout>
        </AuthProvider>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
