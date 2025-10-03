import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { supabase } from '@/integrations/supabase/client';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { useToast } from '@/hooks/use-toast';
import { ArrowLeft, Upload, X, Plus, Trash } from 'lucide-react';
import { RichTextEditor } from '@/components/wiki/RichTextEditor';

export const AddLeader = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [loading, setLoading] = useState(false);
  const [uploadingImage, setUploadingImage] = useState(false);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);

  const [formData, setFormData] = useState({
    name: '',
    title: '',
    email: '',
    phone: '',
    website: '',
    sortOrder: 0,
    bio: {
      Intro: '',
      'Executive Profile': '',
      'Leadership Role': '',
    } as Record<string, string>,
  });

  const [newSection, setNewSection] = useState('');

  const generateSlug = (name: string) =>
    name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (!file.type.startsWith('image/')) {
        toast({ title: 'Invalid File Type', description: 'Please select an image file', variant: 'destructive' });
        return;
      }
      if (file.size > 5 * 1024 * 1024) {
        toast({ title: 'File Too Large', description: 'Please select an image smaller than 5MB', variant: 'destructive' });
        return;
      }
      setSelectedFile(file);
      const reader = new FileReader();
      reader.onload = (e) => setImagePreview(e.target?.result as string);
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
      const fileName = `leader-${Date.now()}-${Math.random().toString(36).substring(2)}.${fileExt}`;
      const { error: uploadError } = await supabase.storage
        .from('employee-avatars')
        .upload(fileName, selectedFile);
      if (uploadError) throw uploadError;
      const { data } = supabase.storage.from('employee-avatars').getPublicUrl(fileName);
      return data.publicUrl;
    } catch (error: any) {
      toast({ title: 'Upload Failed', description: error.message, variant: 'destructive' });
      return null;
    } finally {
      setUploadingImage(false);
    }
  };

  const addCustomSection = () => {
    if (newSection.trim() && !formData.bio[newSection]) {
      setFormData({
        ...formData,
        bio: { ...formData.bio, [newSection.trim()]: '' },
      });
      setNewSection('');
    }
  };

  const removeCustomSection = (section: string) => {
    const { [section]: _, ...rest } = formData.bio;
    setFormData({ ...formData, bio: rest });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.title) {
      toast({ title: 'Missing Required Fields', description: 'Name and Title are required.', variant: 'destructive' });
      return;
    }

    setLoading(true);
    try {
      let imageUrl = null;
      if (selectedFile) {
        imageUrl = await uploadImage();
        if (!imageUrl) {
          setLoading(false);
          return;
        }
      }

      const slug = generateSlug(formData.name);

      const { error } = await supabase.from('leaders').insert([
        {
          name: formData.name,
          title: formData.title,
          email: formData.email || null,
          phone: formData.phone || null,
          website: formData.website || null,
          image: imageUrl,
          slug: slug,
          sort_order: formData.sortOrder,
          bio: JSON.stringify(formData.bio),
        },
      ]);

      if (error) throw error;

      toast({ title: 'Leader Added', description: `${formData.name} has been added successfully.` });
      navigate('/leadership');
    } catch (error: any) {
      toast({ title: 'Error', description: error.message, variant: 'destructive' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <div className="flex items-center space-x-4">
        <Button variant="outline" onClick={() => navigate('/leadership')} className="flex items-center space-x-2">
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Leadership</span>
        </Button>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-2xl font-bold">Add New Leader</CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Profile Picture */}
            <div className="space-y-4">
              <Label>Profile Picture</Label>
              <div className="flex items-start space-x-4">
                {imagePreview ? (
                  <div className="relative">
                    <img src={imagePreview} alt="Profile preview" className="w-24 h-24 rounded-full object-cover border-2 border-border" />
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
                  <p className="text-xs text-muted-foreground">Upload a square image (400x400px or larger). Max file size: 5MB</p>
                </div>
              </div>
            </div>

            {/* Basic Info */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label htmlFor="name">Full Name *</Label>
                <Input id="name" value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} placeholder="e.g. Dr. John Smith" required />
              </div>
              <div className="space-y-2">
                <Label htmlFor="title">Executive Title *</Label>
                <Input id="title" value={formData.title} onChange={(e) => setFormData({ ...formData, title: e.target.value })} placeholder="e.g. Chairman, Managing Director" required />
              </div>
              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input id="email" type="email" value={formData.email} onChange={(e) => setFormData({ ...formData, email: e.target.value })} placeholder="leader@company.com" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="phone">Phone</Label>
                <Input id="phone" value={formData.phone} onChange={(e) => setFormData({ ...formData, phone: e.target.value })} placeholder="+234XXXXXXXXX" />
              </div>
              <div className="space-y-2 md:col-span-2">
                <Label htmlFor="website">Website</Label>
                <Input id="website" value={formData.website} onChange={(e) => setFormData({ ...formData, website: e.target.value })} placeholder="https://example.com" />
              </div>
              <div className="space-y-2 md:col-span-2">
                <Label htmlFor="sortOrder">Display Order</Label>
                <Input id="sortOrder" type="number" value={formData.sortOrder} onChange={(e) => setFormData({ ...formData, sortOrder: parseInt(e.target.value) || 0 })} placeholder="0" min="0" />
                <p className="text-xs text-muted-foreground">Lower numbers appear first. Chairman = 0, MD = 1, etc.</p>
              </div>
            </div>

            {/* Structured Biography */}
            <div className="space-y-6">
              {Object.entries(formData.bio).map(([section, content], idx) => (
                <div key={idx} className="space-y-2">
                  <div className="flex items-center justify-between">
                    <Label>{section}</Label>
                    {section !== 'Intro' && section !== 'Executive Profile' && section !== 'Leadership Role' && (
                      <Button type="button" variant="ghost" size="sm" onClick={() => removeCustomSection(section)}>
                        <Trash className="w-4 h-4 text-red-500" />
                      </Button>
                    )}
                  </div>
                  <RichTextEditor
                    value={content}
                    onChange={(val) => setFormData({ ...formData, bio: { ...formData.bio, [section]: val } })}
                    placeholder={`Write ${section} here...`}
                  />
                </div>
              ))}

              {/* Add Custom Section */}
              <div className="flex items-center space-x-2">
                <Input
                  placeholder="Add new section (e.g. Awards, Publications)"
                  value={newSection}
                  onChange={(e) => setNewSection(e.target.value)}
                />
                <Button type="button" onClick={addCustomSection}>
                  <Plus className="w-4 h-4 mr-1" /> Add
                </Button>
              </div>
            </div>

            {/* Actions */}
            <div className="flex justify-end space-x-4">
              <Button type="button" variant="outline" onClick={() => navigate('/leadership')} disabled={loading || uploadingImage}>Cancel</Button>
              <Button type="submit" disabled={loading || uploadingImage}>
                {loading ? 'Adding Leader...' : uploadingImage ? 'Uploading Image...' : 'Add Leader'}
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
};
