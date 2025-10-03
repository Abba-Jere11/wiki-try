import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { useToast } from '@/hooks/use-toast';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from '@/hooks/useAuth';
import { ArrowLeft, Check, X, User, FileText, Building2, Users, FolderKanban } from 'lucide-react';

// ================= Types =================

interface PendingEmployee {
  id: string;
  name: string;
  role: string;
  department: string;
  department_id: string;
  email: string;
  phone: string;
  start_date: string;
  location: string;
  bio: string;
  image: string;
  slug: string;
  status: string;
  requested_by_email: string;
  created_at: string;
}

interface PendingArticle {
  id: string;
  title: string;
  content: string;
  author: string;
  category: string;
  excerpt: string;
  featured: boolean;
  published_date: string;
  slug: string;
  status: string;
  requested_by_email: string;
  created_at: string;
}

interface PendingEntity {
  id: string;
  name: string;
  description: string;
  slug: string;
  status: string;
  requested_by_email: string;
  created_at: string;
}

interface PendingPartner {
  id: string;
  name: string;
  logo: string;
  website: string;
  description: string;
  slug: string;
  status: string;
  requested_by_email: string;
  created_at: string;
}

interface PendingProject {
  id: string;
  title: string;
  description: string;
  start_date: string;
  end_date: string;
  slug: string;
  status: string;
  requested_by_email: string;
  created_at: string;
}

// ============== Component ==============

export default function AdminDashboard() {
  const navigate = useNavigate();
  const { toast } = useToast();
  const { user } = useAuth();

  const [pendingEmployees, setPendingEmployees] = useState<PendingEmployee[]>([]);
  const [pendingArticles, setPendingArticles] = useState<PendingArticle[]>([]);
  const [pendingEntities, setPendingEntities] = useState<PendingEntity[]>([]);
  const [pendingPartners, setPendingPartners] = useState<PendingPartner[]>([]);
  const [pendingProjects, setPendingProjects] = useState<PendingProject[]>([]);

  const [loading, setLoading] = useState(true);
  const [selectedRequest, setSelectedRequest] = useState<any>(null);
  const [reviewDialog, setReviewDialog] = useState(false);

  useEffect(() => {
    if (!user) {
      navigate('/auth');
      return;
    }
    fetchPendingRequests();
  }, [user, navigate]);

  const fetchPendingRequests = async () => {
    try {
      setLoading(true);

      const [
        employeesResponse,
        articlesResponse,
        entitiesResponse,
        partnersResponse,
        projectsResponse
      ] = await Promise.all([
        supabase.from('pending_employee_requests').select('*').eq('status', 'pending').order('created_at', { ascending: false }),
        supabase.from('pending_article_requests').select('*').eq('status', 'pending').order('created_at', { ascending: false }),
        supabase.from('pending_entities').select('*').eq('status', 'pending').order('created_at', { ascending: false }),
        supabase.from('pending_partners').select('*').eq('status', 'pending').order('created_at', { ascending: false }),
        supabase.from('pending_projects').select('*').eq('request_status', 'pending').order('created_at', { ascending: false }),
      ]);

      if (employeesResponse.error) throw employeesResponse.error;
      if (articlesResponse.error) throw articlesResponse.error;
      if (entitiesResponse.error) throw entitiesResponse.error;
      if (partnersResponse.error) throw partnersResponse.error;
      if (projectsResponse.error) throw projectsResponse.error;

      setPendingEmployees(employeesResponse.data || []);
      setPendingArticles(articlesResponse.data || []);
      setPendingEntities(entitiesResponse.data || []);
      setPendingPartners(partnersResponse.data || []);
      setPendingProjects(projectsResponse.data || []);
    } catch (error) {
      console.error('Error fetching pending requests:', error);
      toast({
        title: 'Error',
        description: 'Failed to fetch pending requests',
        variant: 'destructive',
      });
    } finally {
      setLoading(false);
    }
  };

  // ================= Approve =================

  const handleApprove = async (
    request: any,
    type: 'employee' | 'article' | 'entity' | 'partner' | 'project'
  ) => {
    try {
      let pendingTable:
        | 'pending_employee_requests'
        | 'pending_article_requests'
        | 'pending_entities'
        | 'pending_partners'
        | 'pending_projects';
      let mainTable:
        | 'employees'
        | 'articles'
        | 'entities'
        | 'partners'
        | 'projects';
      let toastTitle = '';

      switch (type) {
        case 'employee':
          pendingTable = 'pending_employee_requests';
          mainTable = 'employees';
          toastTitle = 'Employee approved';
          break;
        case 'article':
          pendingTable = 'pending_article_requests';
          mainTable = 'articles';
          toastTitle = 'Article approved';
          break;
        case 'entity':
          pendingTable = 'pending_entities';
          mainTable = 'entities';
          toastTitle = 'Entity approved';
          break;
        case 'partner':
          pendingTable = 'pending_partners';
          mainTable = 'partners';
          toastTitle = 'Partner approved';
          break;
        case 'project':
          pendingTable = 'pending_projects';
          mainTable = 'projects';
          toastTitle = 'Project approved';
          break;
        default:
          throw new Error('Invalid request type');
      }

      // Ensure unique slug
      let uniqueSlug = request.slug || null;
      if (uniqueSlug) {
        const { data: existingItem } = await supabase
          .from(mainTable)
          .select('slug')
          .eq('slug', uniqueSlug)
          .single();
        if (existingItem) uniqueSlug = `${request.slug}-${Date.now()}`;
      }

       
      // Prepare data for insertion - only include fields that exist in the main table
      const insertData: any = {};
      
      // Copy all fields except metadata fields
      for (const key in request) {
        // For projects, exclude 'request_status' but keep 'status'
        // For others, exclude 'status' but keep other fields
        const shouldExclude = key === 'id' || 
          key === 'type' ||
          key === 'requested_by_email' || 
          key === 'created_at' || 
          key === 'admin_notes' ||
          (type !== 'project' && key === 'status') ||
          (type === 'project' && key === 'request_status');
          
        if (!shouldExclude) {
          insertData[key] = request[key];
        }
      }
      
      // Update slug if it was made unique
      if (uniqueSlug) insertData.slug = uniqueSlug;

      // Insert into main table
      const { error: insertError } = await supabase
        .from(mainTable)
        .insert([insertData]);
      if (insertError) throw insertError;

      // Update status in pending table
      // Projects use 'request_status', others use 'status'
      const statusField = type === 'project' ? 'request_status' : 'status';
      const { error: updateError } = await supabase
        .from(pendingTable)
        .update({ [statusField]: 'approved' })
        .eq('id', request.id);
      if (updateError) throw updateError;

      toast({
        title: toastTitle,
        description:
          type === 'employee'
            ? `${request.name} has been added to the directory`
            : `"${request.name || request.title}" has been approved`,
      });

      setReviewDialog(false);
      fetchPendingRequests();
    } catch (error) {
      console.error(`Error approving ${type}:`, error);
      toast({
        title: 'Error',
        description: `Failed to approve ${type} request`,
        variant: 'destructive',
      });
    }
  };

  // ================= Reject =================

  const handleReject = async (
    request: any,
    type: 'employee' | 'article' | 'entity' | 'partner' | 'project'
  ) => {
    try {
      let pendingTable:
        | 'pending_employee_requests'
        | 'pending_article_requests'
        | 'pending_entities'
        | 'pending_partners'
        | 'pending_projects';

      switch (type) {
        case 'employee':
          pendingTable = 'pending_employee_requests';
          break;
        case 'article':
          pendingTable = 'pending_article_requests';
          break;
        case 'entity':
          pendingTable = 'pending_entities';
          break;
        case 'partner':
          pendingTable = 'pending_partners';
          break;
        case 'project':
          pendingTable = 'pending_projects';
          break;
        default:
          throw new Error('Invalid request type');
      }

       // Update status in pending table
      // Projects use 'request_status', others use 'status'
      const statusField = type === 'project' ? 'request_status' : 'status';
      const { error: updateError } = await supabase
        .from(pendingTable)
        .update({ [statusField]: 'approved' })
        .eq('id', request.id);
      if (updateError) throw updateError;

      toast({
        title: `${type.charAt(0).toUpperCase() + type.slice(1)} request rejected`,
        description: 'The request has been marked as rejected',
      });

      setReviewDialog(false);
      fetchPendingRequests();
    } catch (error) {
      console.error('Error rejecting request:', error);
      toast({
        title: 'Error',
        description: 'Failed to reject request',
        variant: 'destructive',
      });
    }
  };

  const openReviewDialog = (request: any, type: 'employee' | 'article' | 'entity' | 'partner' | 'project') => {
    setSelectedRequest({ ...request, type });
    setReviewDialog(true);
  };

  if (loading) {
    return (
      <div className="container mx-auto py-8 px-4 text-center">
        Loading...
      </div>
    );
  }

  // ================= UI =================
  return (
    <div className="container mx-auto py-8 px-4">
      <div className="max-w-6xl mx-auto">
        <Button variant="ghost" onClick={() => navigate('/')} className="mb-4">
          <ArrowLeft className="w-4 h-4 mr-2" /> Back to Home
        </Button>

        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-3xl font-bold">Admin Dashboard</h1>
            <p className="text-muted-foreground">Review and manage pending requests</p>
          </div>
          <div className="flex gap-2 flex-wrap">
            <Badge variant="secondary"><User className="w-3 h-3 mr-1" /> {pendingEmployees.length} Employees</Badge>
            <Badge variant="secondary"><FileText className="w-3 h-3 mr-1" /> {pendingArticles.length} Articles</Badge>
            <Badge variant="secondary"><Building2 className="w-3 h-3 mr-1" /> {pendingEntities.length} Entities</Badge>
            <Badge variant="secondary"><Users className="w-3 h-3 mr-1" /> {pendingPartners.length} Partners</Badge>
            <Badge variant="secondary"><FolderKanban className="w-3 h-3 mr-1" /> {pendingProjects.length} Projects</Badge>
          </div>
        </div>

        <Tabs defaultValue="employees" className="space-y-6">
          <TabsList className="grid w-full grid-cols-5">
            <TabsTrigger value="employees">Employees ({pendingEmployees.length})</TabsTrigger>
            <TabsTrigger value="articles">Articles ({pendingArticles.length})</TabsTrigger>
            <TabsTrigger value="entities">Entities ({pendingEntities.length})</TabsTrigger>
            <TabsTrigger value="partners">Partners ({pendingPartners.length})</TabsTrigger>
            <TabsTrigger value="projects">Projects ({pendingProjects.length})</TabsTrigger>
          </TabsList>

          {/* Employees */}
          <TabsContent value="employees" className="space-y-4">
            {pendingEmployees.length === 0 ? (
              <Card><CardContent className="py-8 text-center">No pending employee requests</CardContent></Card>
            ) : (
              pendingEmployees.map((req) => (
                <Card key={req.id}>
                  <CardHeader>
                    <CardTitle>{req.name}</CardTitle>
                    <CardDescription>{req.role} • {req.department}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm mb-1">Email: {req.email}</p>
                    <p className="text-sm text-muted-foreground mb-3">Requested by: {req.requested_by_email}</p>
                    <div className="flex gap-2">
                      <Button size="sm" className="bg-green-600 hover:bg-green-700" onClick={() => openReviewDialog(req, 'employee')}>
                        <Check className="w-4 h-4 mr-1" />
                        Approve
                      </Button>
                      <Button size="sm" variant="destructive" onClick={() => openReviewDialog(req, 'employee')}>
                        <X className="w-4 h-4 mr-1" />
                        Reject
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))
            )}
          </TabsContent>

          {/* Articles */}
          <TabsContent value="articles" className="space-y-4">
            {pendingArticles.length === 0 ? (
              <Card><CardContent className="py-8 text-center">No pending article requests</CardContent></Card>
            ) : (
              pendingArticles.map((req) => (
                <Card key={req.id}>
                  <CardHeader>
                    <CardTitle>{req.title}</CardTitle>
                    <CardDescription>By {req.author} • {req.category}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground mb-3">Requested by: {req.requested_by_email}</p>
                    <div className="flex gap-2">
                      <Button size="sm" className="bg-green-600 hover:bg-green-700" onClick={() => openReviewDialog(req, 'article')}>
                        <Check className="w-4 h-4 mr-1" />
                        Approve
                      </Button>
                      <Button size="sm" variant="destructive" onClick={() => openReviewDialog(req, 'article')}>
                        <X className="w-4 h-4 mr-1" />
                        Reject
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))
            )}
          </TabsContent>

          {/* Entities */}
          <TabsContent value="entities" className="space-y-4">
            {pendingEntities.length === 0 ? (
              <Card><CardContent className="py-8 text-center">No pending entity requests</CardContent></Card>
            ) : (
              pendingEntities.map((req) => (
                <Card key={req.id}>
                  <CardHeader><CardTitle>{req.name}</CardTitle></CardHeader>
                  <CardContent>
                    <p className="text-sm mb-1">{req.description}</p>
                    <p className="text-sm text-muted-foreground mb-3">Requested by: {req.requested_by_email}</p>
                    <div className="flex gap-2">
                      <Button size="sm" className="bg-green-600 hover:bg-green-700" onClick={() => openReviewDialog(req, 'entity')}>
                        <Check className="w-4 h-4 mr-1" />
                        Approve
                      </Button>
                      <Button size="sm" variant="destructive" onClick={() => openReviewDialog(req, 'entity')}>
                        <X className="w-4 h-4 mr-1" />
                        Reject
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))
            )}
          </TabsContent>

          {/* Partners */}
          <TabsContent value="partners" className="space-y-4">
            {pendingPartners.length === 0 ? (
              <Card><CardContent className="py-8 text-center">No pending partner requests</CardContent></Card>
            ) : (
              pendingPartners.map((req) => (
                <Card key={req.id}>
                  <CardHeader><CardTitle>{req.name}</CardTitle></CardHeader>
                  <CardContent>
                    <p className="text-sm mb-1">{req.description}</p>
                    <p className="text-sm mb-1">Website: {req.website}</p>
                    <p className="text-sm text-muted-foreground mb-3">Requested by: {req.requested_by_email}</p>
                    <div className="flex gap-2">
                      <Button size="sm" className="bg-green-600 hover:bg-green-700" onClick={() => openReviewDialog(req, 'partner')}>
                        <Check className="w-4 h-4 mr-1" />
                        Approve
                      </Button>
                      <Button size="sm" variant="destructive" onClick={() => openReviewDialog(req, 'partner')}>
                        <X className="w-4 h-4 mr-1" />
                        Reject
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))
            )}
          </TabsContent>

          {/* Projects */}
          <TabsContent value="projects" className="space-y-4">
            {pendingProjects.length === 0 ? (
              <Card><CardContent className="py-8 text-center">No pending project requests</CardContent></Card>
            ) : (
              pendingProjects.map((req) => (
                <Card key={req.id}>
                  <CardHeader><CardTitle>{req.title}</CardTitle></CardHeader>
                  <CardContent>
                    <p className="text-sm mb-1">{req.description}</p>
                    <p className="text-sm text-muted-foreground mb-3">Requested by: {req.requested_by_email}</p>
                    <div className="flex gap-2">
                      <Button size="sm" className="bg-green-600 hover:bg-green-700" onClick={() => openReviewDialog(req, 'project')}>
                        <Check className="w-4 h-4 mr-1" />
                        Approve
                      </Button>
                      <Button size="sm" variant="destructive" onClick={() => openReviewDialog(req, 'project')}>
                        <X className="w-4 h-4 mr-1" />
                        Reject
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))
            )}
          </TabsContent>
        </Tabs>
      </div>

      {/* Review dialog */}
      <Dialog open={reviewDialog} onOpenChange={setReviewDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Review {selectedRequest?.type} Request</DialogTitle>
            <DialogDescription>
              Are you sure you want to approve or reject this request?
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div className="bg-muted/50 p-4 rounded-lg">
              <h4 className="font-medium mb-2">Request Details</h4>
              <div className="text-sm space-y-1">
                <p><strong>Name/Title:</strong> {selectedRequest?.name || selectedRequest?.title}</p>
                <p><strong>Requested by:</strong> {selectedRequest?.requested_by_email}</p>
                <p><strong>Date:</strong> {selectedRequest && new Date(selectedRequest.created_at).toLocaleString()}</p>
              </div>
            </div>
            <div className="flex gap-2">
              <Button className="bg-green-600 hover:bg-green-700 flex-1" onClick={() => handleApprove(selectedRequest, selectedRequest?.type)}>
                <Check className="w-4 h-4 mr-2" /> Approve
              </Button>
              <Button className="flex-1" variant="destructive" onClick={() => handleReject(selectedRequest, selectedRequest?.type)}>
                <X className="w-4 h-4 mr-2" /> Reject
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}