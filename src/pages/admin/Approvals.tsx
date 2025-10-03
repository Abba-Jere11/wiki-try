import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from '@/hooks/useAuth';
import {
  ArrowLeft,
  Check,
  X,
  Users,
  FileText,
  Clock,
  Bell,
  CheckCircle2,
  XCircle,
  AlertCircle,
  Building2,
  FolderKanban,
} from 'lucide-react';

type RequestType = 'family' | 'article' | 'entity' | 'partner' | 'project';

interface PendingRequest {
  id: string;
  type: RequestType;
  title: string;
  subtitle?: string;
  created_at: string;
  requested_by_email: string;
  status: 'pending' | 'approved' | 'rejected';
  data: any;
}

export default function Approvals() {
  const navigate = useNavigate();
  const { toast } = useToast();
  const { user } = useAuth();

  const [requests, setRequests] = useState<PendingRequest[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedRequest, setSelectedRequest] = useState<PendingRequest | null>(null);
  const [reviewDialog, setReviewDialog] = useState(false);
  const [adminNotes, setAdminNotes] = useState('');
  const [filter, setFilter] = useState<'all' | 'pending' | 'approved' | 'rejected'>('all');

  useEffect(() => {
    if (!user) {
      navigate('/auth');
      return;
    }
    fetchAllRequests();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user, navigate]);

  const fetchAllRequests = async () => {
    try {
      setLoading(true);

      const [
        employeesResponse,
        articlesResponse,
        entitiesResponse,
        partnersResponse,
        projectsResponse,
      ] = await Promise.all([
        supabase.from('pending_employee_requests').select('*').order('created_at', { ascending: false }),
        supabase.from('pending_article_requests').select('*').order('created_at', { ascending: false }),
        supabase.from('pending_entities').select('*').order('created_at', { ascending: false }),
        supabase.from('pending_partners').select('*').order('created_at', { ascending: false }),
        // projects often uses request_status; still we select all rows
        supabase.from('pending_projects').select('*').order('created_at', { ascending: false }),
      ]);

      if (employeesResponse.error) throw employeesResponse.error;
      if (articlesResponse.error) throw articlesResponse.error;
      if (entitiesResponse.error) throw entitiesResponse.error;
      if (partnersResponse.error) throw partnersResponse.error;
      if (projectsResponse.error) throw projectsResponse.error;

      const familyRequests: PendingRequest[] = (employeesResponse.data || []).map((req: any) => ({
        id: req.id,
        type: 'family',
        title: req.name,
        subtitle: `${req.role || req.position || ''} ${req.department ? `• ${req.department}` : ''}`.trim(),
        created_at: req.created_at,
        requested_by_email: req.requested_by_email || req.requested_by,
        status: (req.status as 'pending' | 'approved' | 'rejected') || 'pending',
        data: req,
      }));

      const articleRequests: PendingRequest[] = (articlesResponse.data || []).map((req: any) => ({
        id: req.id,
        type: 'article',
        title: req.title,
        subtitle: `By ${req.author || 'Unknown'}${req.category ? ` • ${req.category}` : ''}`,
        created_at: req.created_at,
        requested_by_email: req.requested_by_email,
        status: (req.status as 'pending' | 'approved' | 'rejected') || 'pending',
        data: req,
      }));

      const entityRequests: PendingRequest[] = (entitiesResponse.data || []).map((req: any) => ({
        id: req.id,
        type: 'entity',
        title: req.name,
        subtitle: (req.description && req.description.slice(0, 80)) || '',
        created_at: req.created_at,
        requested_by_email: req.requested_by_email,
        status: (req.status as 'pending' | 'approved' | 'rejected') || 'pending',
        data: req,
      }));

      const partnerRequests: PendingRequest[] = (partnersResponse.data || []).map((req: any) => ({
        id: req.id,
        type: 'partner',
        title: req.name,
        subtitle: req.website || (req.description && req.description.slice(0, 80)) || '',
        created_at: req.created_at,
        requested_by_email: req.requested_by_email,
        status: (req.status as 'pending' | 'approved' | 'rejected') || 'pending',
        data: req,
      }));

      const projectRequests: PendingRequest[] = (projectsResponse.data || []).map((req: any) => ({
        id: req.id,
        type: 'project',
        title: req.title || req.name || 'Untitled project',
        subtitle: (req.description && req.description.slice(0, 80)) || `${req.start_date || ''} ${req.end_date ? `• ${req.end_date}` : ''}`,
        created_at: req.created_at,
        requested_by_email: req.requested_by_email,
        // projects may use request_status field
        status: (req.request_status as 'pending' | 'approved' | 'rejected') || (req.status as 'pending' | 'approved' | 'rejected') || 'pending',
        data: req,
      }));

      const allRequests = [...familyRequests, ...articleRequests, ...entityRequests, ...partnerRequests, ...projectRequests]
        .sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime());

      setRequests(allRequests);
    } catch (error) {
      console.error('Error fetching requests:', error);
      toast({
        title: "Error",
        description: "Failed to fetch approval requests",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  const mapTypeToTables = (type: RequestType) => {
    switch (type) {
      case 'family':
        return { pendingTable: 'pending_employee_requests', mainTable: 'employees', statusField: 'status' };
      case 'article':
        return { pendingTable: 'pending_article_requests', mainTable: 'articles', statusField: 'status' };
      case 'entity':
        return { pendingTable: 'pending_entities', mainTable: 'entities', statusField: 'status' };
      case 'partner':
        return { pendingTable: 'pending_partners', mainTable: 'partners', statusField: 'status' };
      case 'project':
        return { pendingTable: 'pending_projects', mainTable: 'projects', statusField: 'request_status' };
      default:
        throw new Error('Unknown type');
    }
  };

  const ensureUniqueSlug = async (slug: string, mainTable: string) => {
    if (!slug) return slug;
    try {
      const { data } = await supabase.from(mainTable).select('slug').eq('slug', slug).limit(1);
      if (data && (data as any[]).length > 0) {
        // append timestamp to make unique
        return `${slug}-${Date.now()}`;
      }
    } catch (err) {
      // just fallback to original slug if check fails
      console.warn('slug uniqueness check failed', err);
    }
    return slug;
  };

  const prepareInsertData = (raw: any, type: RequestType) => {
    const insertData: any = {};
    for (const key in raw) {
      if (Object.prototype.hasOwnProperty.call(raw, key)) {
        // exclude metadata fields that shouldn't go into the "main" tables
        const exclude =
          key === 'id' ||
          key === 'created_at' ||
          key === 'requested_by_email' ||
          key === 'admin_notes' ||
          key === 'type' ||
          key === 'request_status' ||
          key === 'status';
        if (!exclude) {
          insertData[key] = raw[key];
        }
      }
    }
    return insertData;
  };

  const handleApprove = async (request: PendingRequest) => {
    try {
      const { pendingTable, mainTable, statusField } = mapTypeToTables(request.type);

      // Prepare data
      const insertData = prepareInsertData(request.data, request.type);

      // Ensure unique slug if present
      if (insertData.slug) {
        insertData.slug = await ensureUniqueSlug(insertData.slug, mainTable);
      }

      // Insert into main table
      const { error: insertError } = await supabase.from(mainTable).insert([insertData]);
      if (insertError) throw insertError;

      // Update pending table status (and admin_notes)
      const updatePayload: any = { [statusField]: 'approved' };
      if (adminNotes) updatePayload.admin_notes = adminNotes;

      const { error: updateError } = await supabase
        .from(pendingTable)
        .update(updatePayload)
        .eq('id', request.id);

      if (updateError) throw updateError;

      toast({
        title: request.type === 'family' ? 'Family member approved' : 'Request approved',
        description:
          request.type === 'family'
            ? `${request.title} has been added to the family directory`
            : `"${request.title}" has been approved`,
      });

      setReviewDialog(false);
      setAdminNotes('');
      setSelectedRequest(null);
      fetchAllRequests();
    } catch (error) {
      console.error('Error approving request:', error);
      toast({
        title: "Error",
        description: "Failed to approve request",
        variant: "destructive",
      });
    }
  };

  const handleReject = async (request: PendingRequest) => {
    try {
      const { pendingTable, statusField } = mapTypeToTables(request.type);

      const updatePayload: any = { [statusField]: 'rejected' };
      if (adminNotes) updatePayload.admin_notes = adminNotes;

      const { error } = await supabase
        .from(pendingTable)
        .update(updatePayload)
        .eq('id', request.id);

      if (error) throw error;

      toast({
        title: `${request.type === 'family' ? 'Family' : 'Request'} rejected`,
        description: 'The request has been marked as rejected',
      });

      setReviewDialog(false);
      setAdminNotes('');
      setSelectedRequest(null);
      fetchAllRequests();
    } catch (error) {
      console.error('Error rejecting request:', error);
      toast({
        title: "Error",
        description: "Failed to reject request",
        variant: "destructive",
      });
    }
  };

  const openReviewDialog = (request: PendingRequest) => {
    setSelectedRequest(request);
    setAdminNotes(request.data?.admin_notes || '');
    setReviewDialog(true);
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'approved':
        return <CheckCircle2 className="w-4 h-4 text-green-500" />;
      case 'rejected':
        return <XCircle className="w-4 h-4 text-red-500" />;
      default:
        return <AlertCircle className="w-4 h-4 text-yellow-500" />;
    }
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'approved':
        return <Badge className="bg-green-100 text-green-800 border-green-200">Approved</Badge>;
      case 'rejected':
        return <Badge className="bg-red-100 text-red-800 border-red-200">Rejected</Badge>;
      default:
        return <Badge className="bg-yellow-100 text-yellow-800 border-yellow-200">Pending</Badge>;
    }
  };

  const filteredRequests = requests.filter((request) => {
    if (filter === 'all') return true;
    return request.status === filter;
  });

  const pendingCount = requests.filter((r) => r.status === 'pending').length;
  const approvedCount = requests.filter((r) => r.status === 'approved').length;
  const rejectedCount = requests.filter((r) => r.status === 'rejected').length;

  const getIconByType = (type: RequestType) => {
    switch (type) {
      case 'family':
        return <Users className="w-5 h-5 text-primary" />;
      case 'article':
        return <FileText className="w-5 h-5 text-primary" />;
      case 'entity':
        return <Building2 className="w-5 h-5 text-primary" />;
      case 'partner':
        return <Users className="w-5 h-5 text-primary" />; // reuse Users if you don't have a partner icon
      case 'project':
        return <FolderKanban className="w-5 h-5 text-primary" />;
      default:
        return <FileText className="w-5 h-5 text-primary" />;
    }
  };

  if (loading) {
    return (
      <div className="container mx-auto py-8 px-4">
        <div className="text-center">Loading approvals...</div>
      </div>
    );
  }

  return (
    <div className="container mx-auto py-8 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="mb-6">
          <Button
            variant="ghost"
            onClick={() => navigate('/admin/dashboard')}
            className="mb-4"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Dashboard
          </Button>

          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold flex items-center gap-3">
                <Bell className="w-8 h-8 text-primary" />
                Approvals Center
              </h1>
              <p className="text-muted-foreground">Manage all submission requests and approvals</p>
            </div>
            <div className="flex gap-2">
              <Badge variant="secondary" className="flex items-center gap-1">
                <AlertCircle className="w-3 h-3" />
                {pendingCount} Pending
              </Badge>
              <Badge variant="secondary" className="flex items-center gap-1">
                <CheckCircle2 className="w-3 h-3" />
                {approvedCount} Approved
              </Badge>
              <Badge variant="secondary" className="flex items-center gap-1">
                <XCircle className="w-3 h-3" />
                {rejectedCount} Rejected
              </Badge>
            </div>
          </div>
        </div>

        <Tabs value={filter} onValueChange={setFilter as any} className="space-y-6">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="all">All ({requests.length})</TabsTrigger>
            <TabsTrigger value="pending">Pending ({pendingCount})</TabsTrigger>
            <TabsTrigger value="approved">Approved ({approvedCount})</TabsTrigger>
            <TabsTrigger value="rejected">Rejected ({rejectedCount})</TabsTrigger>
          </TabsList>

          <TabsContent value={filter} className="space-y-4">
            {filteredRequests.length === 0 ? (
              <Card>
                <CardContent className="py-12 text-center">
                  <Bell className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
                  <h3 className="text-lg font-medium mb-2">No requests found</h3>
                  <p className="text-muted-foreground">
                    {filter === 'all'
                      ? "No approval requests have been submitted yet"
                      : `No ${filter} requests found`}
                  </p>
                </CardContent>
              </Card>
            ) : (
              filteredRequests.map((request) => (
                <Card key={request.id} className="transition-all hover:shadow-md">
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div className="flex items-start gap-3">
                        <div className="mt-1">
                          {getIconByType(request.type)}
                        </div>
                        <div>
                          <CardTitle className="text-lg">{request.title}</CardTitle>
                          <CardDescription className="flex items-center gap-2">
                            {request.subtitle}
                          </CardDescription>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        {getStatusIcon(request.status)}
                        {getStatusBadge(request.status)}
                        <Badge variant="outline" className="text-xs">
                          <Clock className="w-3 h-3 mr-1" />
                          {new Date(request.created_at).toLocaleDateString()}
                        </Badge>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="flex items-center justify-between">
                      <div className="text-sm text-muted-foreground">
                        Requested by: <span className="font-medium">{request.requested_by_email}</span>
                      </div>
                      {request.status === 'pending' && (
                        <div className="flex gap-2">
                          <Button
                            size="sm"
                            onClick={() => openReviewDialog(request)}
                            className="bg-green-600 hover:bg-green-700"
                          >
                            <Check className="w-4 h-4 mr-1" />
                            Approve
                          </Button>
                          <Button
                            size="sm"
                            variant="destructive"
                            onClick={() => openReviewDialog(request)}
                          >
                            <X className="w-4 h-4 mr-1" />
                            Reject
                          </Button>
                        </div>
                      )}
                      {request.status !== 'pending' && (
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => openReviewDialog(request)}
                        >
                          View Details
                        </Button>
                      )}
                    </div>
                  </CardContent>
                </Card>
              ))
            )}
          </TabsContent>
        </Tabs>
      </div>

      <Dialog open={reviewDialog} onOpenChange={setReviewDialog}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              {selectedRequest?.type === 'family' ? (
                <Users className="w-5 h-5" />
              ) : (
                <FileText className="w-5 h-5" />
              )}
              Review {selectedRequest?.type === 'family' ? 'Family' : selectedRequest?.type === 'article' ? 'Article' : selectedRequest?.type === 'entity' ? 'Entity' : selectedRequest?.type === 'partner' ? 'Partner' : 'Project'} Request
            </DialogTitle>
            <DialogDescription>
              {selectedRequest?.title} - Status: {selectedRequest?.status}
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div className="bg-muted/50 p-4 rounded-lg">
              <h4 className="font-medium mb-2">Request Details</h4>
              <div className="text-sm space-y-1">
                <p><strong>Title:</strong> {selectedRequest?.title}</p>
                <p><strong>Subtitle:</strong> {selectedRequest?.subtitle}</p>
                <p><strong>Requested by:</strong> {selectedRequest?.requested_by_email}</p>
                <p><strong>Date:</strong> {selectedRequest && new Date(selectedRequest.created_at).toLocaleString()}</p>
              </div>
            </div>

            <div>
              <Label htmlFor="admin_notes">Admin Notes</Label>
              <Textarea
                id="admin_notes"
                placeholder="Add notes about this decision..."
                value={adminNotes}
                onChange={(e) => setAdminNotes(e.target.value)}
                rows={3}
                disabled={selectedRequest?.status !== 'pending'}
              />
            </div>

            {selectedRequest?.status === 'pending' && (
              <div className="flex gap-2">
                <Button
                  onClick={() => selectedRequest && handleApprove(selectedRequest)}
                  className="bg-green-600 hover:bg-green-700 flex-1"
                >
                  <Check className="w-4 h-4 mr-2" />
                  Approve Request
                </Button>
                <Button
                  onClick={() => selectedRequest && handleReject(selectedRequest)}
                  variant="destructive"
                  className="flex-1"
                >
                  <X className="w-4 h-4 mr-2" />
                  Reject Request
                </Button>
              </div>
            )}
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
