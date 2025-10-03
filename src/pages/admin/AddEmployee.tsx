// AddEmployee.tsx
import { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { supabase } from '@/integrations/supabase/client';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { useToast } from '@/hooks/use-toast';
import { ArrowLeft, Upload, X, Trash } from 'lucide-react';
import { RichTextEditor } from '@/components/wiki/RichTextEditor';

interface Department {
  id: string;
  name: string;
}

interface CustomSection {
  id: string;
  title: string;
  content: string;
}

export const AddEmployee = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [loading, setLoading] = useState(false);
  const [uploadingImage, setUploadingImage] = useState(false);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [departments, setDepartments] = useState<Department[]>([]);
  const [customSections, setCustomSections] = useState<CustomSection[]>([]);

  const [formData, setFormData] = useState({
    // original fields (kept)
    name: '',
    role: '',
    department: '',
    departmentId: '',
    email: '',
    phone: '',
    bio: '', // legacy single bio (kept for compatibility)
    startDate: '',
    location: '',
    workStatus: 'in_office',

    // NEW: header and structured sections (editable)
    header: '',
    biography: '',
    career: '',
    education: '',
    personalLife: '',
  });

  useEffect(() => {
    fetchDepartments();
  }, []);

  const fetchDepartments = async () => {
    try {
      const { data, error } = await supabase
        .from('departments')
        .select('id, name')
        .order('name');

      if (error) {
        throw error;
      }

      setDepartments(data || []);
      if (!data || data.length === 0) {
        toast({
          title: "No Departments Found",
          description: "Please add some departments first before adding employees.",
          variant: "destructive"
        });
      }
    } catch (error: any) {
      toast({
        title: "Error",
        description: "Failed to load departments: " + (error?.message || error),
        variant: "destructive"
      });
    }
  };

  const generateSlug = (name: string) =>
    name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');

  const handleDepartmentChange = (departmentId: string) => {
    const selectedDept = departments.find(d => d.id === departmentId);
    setFormData({
      ...formData,
      departmentId,
      department: selectedDept?.name || ''
    });
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (!file.type.startsWith('image/')) {
        toast({ title: "Invalid File Type", description: "Please select an image file (PNG, JPG, etc.)", variant: "destructive" });
        return;
      }

      if (file.size > 5 * 1024 * 1024) {
        toast({ title: "File Too Large", description: "Please select an image smaller than 5MB", variant: "destructive" });
        return;
      }

      setSelectedFile(file);
      const reader = new FileReader();
      reader.onload = (ev) => setImagePreview(ev.target?.result as string);
      reader.readAsDataURL(file);
    }
  };

  const removeImage = () => {
    setSelectedFile(null);
    setImagePreview(null);
    const fileInput = document.getElementById('profileImage') as HTMLInputElement;
    if (fileInput) fileInput.value = '';
  };

  const uploadImage = async (): Promise<string | null> => {
    if (!selectedFile) return null;
    setUploadingImage(true);
    try {
      const fileExt = selectedFile.name.split('.').pop();
      const fileName = `${Date.now()}-${Math.random().toString(36).substring(2)}.${fileExt}`;
      const filePath = `${fileName}`;

      const { error: uploadError } = await supabase.storage
        .from('employee-avatars')
        .upload(filePath, selectedFile);

      if (uploadError) throw uploadError;

      const { data } = supabase.storage.from('employee-avatars').getPublicUrl(filePath);
      return data.publicUrl;
    } catch (error: any) {
      toast({ title: "Upload Failed", description: error?.message || String(error), variant: "destructive" });
      return null;
    } finally {
      setUploadingImage(false);
    }
  };

  // Custom sections helpers
  const addCustomSection = () => {
    const id = Date.now().toString();
    setCustomSections(prev => [...prev, { id, title: 'New section', content: '' }]);
  };

  const updateCustomSection = (id: string, field: 'title' | 'content', value: string) => {
    setCustomSections(prev => prev.map(s => s.id === id ? { ...s, [field]: value } : s));
  };

  const removeCustomSection = (id: string) => {
    setCustomSections(prev => prev.filter(s => s.id !== id));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // basic validation (keep your original checks)
    if (!formData.name || !formData.role || !formData.email) {
      toast({ title: "Missing Required Fields", description: "Please fill in Name, Role, and Email.", variant: "destructive" });
      return;
    }
    if (!formData.location) {
      toast({ title: "Location Required", description: "Please select an office location for the employee.", variant: "destructive" });
      return;
    }

    setLoading(true);
    try {
      // image upload
      let imageUrl: string | null = null;
      if (selectedFile) {
        imageUrl = await uploadImage();
        if (!imageUrl) {
          setLoading(false);
          return; // abort if upload failed
        }
      }

      const slug = generateSlug(formData.name);

      // Build sections object. Include header and standard sections, plus custom ones.
      const sections: Record<string, string> = {};

      // Header / Intro
      if (formData.header && formData.header.trim() !== '') {
        sections['Header'] = formData.header.trim();
      }

      // Keep both 'bio' legacy and structured 'biography' field compatibility:
      const biographyContent = formData.biography?.trim() || formData.bio?.trim() || '';
      if (biographyContent) sections['Biography'] = biographyContent;

      if (formData.career?.trim()) sections['Career'] = formData.career.trim();
      if (formData.education?.trim()) sections['Education'] = formData.education.trim();
      if (formData.personalLife?.trim()) sections['Personal life'] = formData.personalLife.trim();

      // Add custom sections (use their title as key)
      customSections.forEach((s) => {
        const t = (s.title || '').trim();
        if (t) sections[t] = s.content || '';
      });

      // Fallback: if no structured sections but old "bio" exists, store as Biography
      if (Object.keys(sections).length === 0 && formData.bio && formData.bio.trim()) {
        sections['Biography'] = formData.bio.trim();
      }

      // Serialize to JSON and save to bio column
      const bioJson = JSON.stringify(sections);

      const insertRow = {
        name: formData.name,
        role: formData.role,
        department: formData.department,
        department_id: formData.departmentId || null,
        email: formData.email,
        phone: formData.phone || null,
        bio: bioJson,
        start_date: formData.startDate || null,
        location: formData.location || null,
        work_status: formData.workStatus || 'in_office',
        image: imageUrl,
        slug
      };

      const { error } = await supabase.from('employees').insert([insertRow]);

      if (error) throw error;

      toast({ title: "Employee Added", description: `${formData.name} has been added successfully.` });
      navigate('/employees');
    } catch (error: any) {
      toast({ title: "Error", description: error?.message || String(error), variant: "destructive" });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <div className="flex items-center space-x-4">
        <Button variant="outline" onClick={() => navigate('/employees')} className="flex items-center space-x-2">
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Employees</span>
        </Button>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-2xl font-bold">Add New Employee</CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Profile Picture Upload */}
            <div className="space-y-4">
              <Label>Profile Picture</Label>
              <div className="flex items-start space-x-4">
                {imagePreview ? (
                  <div className="relative">
                    <img
                      src={imagePreview}
                      alt="Profile preview"
                      className="w-24 h-24 rounded-full object-cover border-2 border-border"
                    />
                    <Button type="button" variant="destructive" size="sm" className="absolute -top-2 -right-2 h-6 w-6 rounded-full p-0" onClick={removeImage}>
                      <X className="w-3 h-3" />
                    </Button>
                  </div>
                ) : (
                  <div className="w-24 h-24 rounded-full bg-muted border-2 border-dashed border-muted-foreground flex items-center justify-center">
                    <Upload className="w-6 h-6 text-muted-foreground" />
                  </div>
                )}
                <div className="flex-1 space-y-2">
                  <Input id="profileImage" type="file" accept="image/*" onChange={handleFileSelect} className="cursor-pointer" />
                  <p className="text-xs text-muted-foreground">Upload a square image (recommended: 400x400px or larger). Max file size: 5MB</p>
                </div>
              </div>
            </div>

            {/* Primary fields - NAME, ROLE, DEPARTMENT, EMAIL, PHONE, START DATE */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label htmlFor="name">Full Name *</Label>
                <Input id="name" value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} placeholder="e.g. John Smith" required />
              </div>

              <div className="space-y-2">
                <Label htmlFor="role">Job Title *</Label>
                <Input id="role" value={formData.role} onChange={(e) => setFormData({ ...formData, role: e.target.value })} placeholder="e.g. Senior Developer" required />
              </div>

              <div className="space-y-2">
                <Label htmlFor="department">Department</Label>
                {departments.length === 0 ? (
                  <div className="p-3 border border-dashed rounded-md text-sm text-muted-foreground">No departments available. <Link to="/admin/add-department" className="text-primary hover:underline">Add a department first</Link>.</div>
                ) : (
                  <Select onValueChange={handleDepartmentChange} value={formData.departmentId}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select a department" />
                    </SelectTrigger>
                    <SelectContent>
                      {departments.map((dept) => <SelectItem key={dept.id} value={dept.id}>{dept.name}</SelectItem>)}
                    </SelectContent>
                  </Select>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="email">Email *</Label>
                <Input id="email" type="email" value={formData.email} onChange={(e) => setFormData({ ...formData, email: e.target.value })} placeholder="john.smith@company.com" required />
              </div>

              <div className="space-y-2">
                <Label htmlFor="phone">Phone Number</Label>
                <Input id="phone" value={formData.phone} onChange={(e) => setFormData({ ...formData, phone: e.target.value })} placeholder="e.g. 080XXXXXXXX or +234XXXXXXXXX" />
                <p className="text-xs text-muted-foreground">Enter Nigerian mobile number format</p>
              </div>

              <div className="space-y-2">
                <Label htmlFor="startDate">Start Date</Label>
                <Input id="startDate" type="date" value={formData.startDate} onChange={(e) => setFormData({ ...formData, startDate: e.target.value })} />
              </div>
            </div>

            {/* Location & Work Status */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label htmlFor="location">Office Location *</Label>
                <Select onValueChange={(value) => setFormData({ ...formData, location: value })} value={formData.location}>
                  <SelectTrigger><SelectValue placeholder="Select office location" /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Abuja (Head Office)">Abuja (Head Office)</SelectItem>
                    <SelectItem value="Maiduguri">Maiduguri</SelectItem>
                    <SelectItem value="Kaduna">Kaduna</SelectItem>
                    <SelectItem value="Minna">Minna</SelectItem>
                    <SelectItem value="Damaturu">Damaturu</SelectItem>
                  </SelectContent>
                </Select>
                <p className="text-xs text-muted-foreground">Primary work location for this employee</p>
              </div>

              <div className="space-y-2">
                <Label htmlFor="workStatus">Work Status *</Label>
                <Select onValueChange={(value) => setFormData({ ...formData, workStatus: value })} value={formData.workStatus}>
                  <SelectTrigger><SelectValue placeholder="Select work status" /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="in_office">In Office</SelectItem>
                    <SelectItem value="on_site">On Site</SelectItem>
                  </SelectContent>
                </Select>
                <p className="text-xs text-muted-foreground">Current work arrangement for this employee</p>
              </div>
            </div>

            {/* Legacy single bio (kept) */}
            <div className="space-y-2">
              <Label>Legacy Bio (optional)</Label>
              <Input value={formData.bio} onChange={(e) => setFormData({ ...formData, bio: e.target.value })} placeholder="Short text fallback if sections are empty" />
              <p className="text-xs text-muted-foreground">This field is kept for backwards compatibility. If left empty, the structured sections will be used.</p>
            </div>

            {/* NEW: Header (short intro) */}
            <div className="space-y-2">
              <Label>Header / Short intro</Label>
              <RichTextEditor
                value={formData.header}
                onChange={(val) => setFormData({ ...formData, header: val })}
                placeholder="Write a short one-line intro shown below the name (like Wikipedia lead sentence)"
              />
              <p className="text-xs text-muted-foreground">
                Shown as the opening intro under the employee's name. Supports links and formatting (like Wikipedia lead section).
              </p>
            </div>


            {/* NEW: Structured sections */}
            <div className="space-y-4">
              <h3 className="text-lg font-medium">Sections</h3>

              <div className="space-y-2">
                <Label>Biography</Label>
                <RichTextEditor value={formData.biography} onChange={(val) => setFormData({ ...formData, biography: val })} />
              </div>

              <div className="space-y-2">
                <Label>Career</Label>
                <RichTextEditor value={formData.career} onChange={(val) => setFormData({ ...formData, career: val })} />
              </div>

              <div className="space-y-2">
                <Label>Education</Label>
                <RichTextEditor value={formData.education} onChange={(val) => setFormData({ ...formData, education: val })} />
              </div>

              <div className="space-y-2">
                <Label>Personal life</Label>
                <RichTextEditor value={formData.personalLife} onChange={(val) => setFormData({ ...formData, personalLife: val })} />
              </div>

              {/* Custom sections */}
              <div>
                <div className="flex items-center justify-between mb-2">
                  <h4 className="font-medium">Custom Sections</h4>
                  <Button type="button" onClick={addCustomSection}>+ Add section</Button>
                </div>

                {customSections.length === 0 && <p className="text-xs text-muted-foreground">No custom sections yet. Use "Add section" to create additional sections (e.g., Awards, Publications).</p>}

                <div className="space-y-4">
                  {customSections.map((sec) => (
                    <div key={sec.id} className="border rounded p-3">
                      <div className="flex items-center justify-between gap-3 mb-2">
                        <Input value={sec.title} onChange={(e) => updateCustomSection(sec.id, 'title', e.target.value)} className="flex-1" />
                        <Button type="button" variant="destructive" onClick={() => removeCustomSection(sec.id)} title="Remove section">
                          <Trash className="w-4 h-4" />
                        </Button>
                      </div>
                      <RichTextEditor value={sec.content} onChange={(val) => updateCustomSection(sec.id, 'content', val)} />
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Actions */}
            <div className="flex justify-end space-x-4">
              <Button type="button" variant="outline" onClick={() => navigate('/employees')} disabled={loading || uploadingImage}>Cancel</Button>
              <Button type="submit" disabled={loading || uploadingImage}>
                {loading ? 'Adding Employee...' : uploadingImage ? 'Uploading Image...' : 'Add Employee'}
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
};
