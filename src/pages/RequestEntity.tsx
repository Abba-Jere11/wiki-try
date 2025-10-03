import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import * as z from 'zod';
import { Button } from '@/components/ui/button';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { supabase } from '@/integrations/supabase/client';
import { RichTextEditor } from '@/components/wiki/RichTextEditor';

const formSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  type: z.string().optional(),
  description: z.string().optional(),
  location: z.string().optional(),
  address: z.string().optional(),
  contact_email: z.string().email().optional().or(z.literal('')),
  contact_phone: z.string().optional(),
  head_person: z.string().optional(),
  requested_by_email: z.string().email('Please enter a valid email address'),
  departments: z.array(z.object({
    name: z.string().min(1, 'Department name is required'),
    head: z.string().optional(),
  })).optional(),
});

type FormValues = z.infer<typeof formSchema>;

export const RequestEntity = () => {
  const [loading, setLoading] = useState(false);
  const [departments, setDepartments] = useState<Array<{ name: string; head: string }>>([]);
  const { toast } = useToast();
  const navigate = useNavigate();

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: '',
      type: '',
      description: '',
      location: '',
      address: '',
      contact_email: '',
      contact_phone: '',
      head_person: '',
      requested_by_email: '',
      departments: [],
    },
  });

  const addDepartment = () => {
    setDepartments([...departments, { name: '', head: '' }]);
  };

  const removeDepartment = (index: number) => {
    setDepartments(departments.filter((_, i) => i !== index));
  };

  const updateDepartment = (index: number, field: 'name' | 'head', value: string) => {
    const updated = [...departments];
    updated[index][field] = value;
    setDepartments(updated);
  };

  const onSubmit = async (values: FormValues) => {
    setLoading(true);
    try {
      const slug = values.name.toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, '');
      
      // Filter out empty departments
      const validDepartments = departments.filter(dept => dept.name.trim() !== '');
      
      const { error } = await supabase
        .from('pending_entities')
        .insert({
          ...values,
          slug,
          departments: validDepartments.length > 0 ? validDepartments : null,
        } as any);

      if (error) throw error;

      toast({
        title: "Request submitted successfully",
        description: "Your entity request has been submitted for admin approval.",
      });

      navigate('/');
    } catch (error: any) {
      toast({
        title: "Error",
        description: error.message || "Failed to submit request",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full">
      <div className="border-b bg-background px-4 py-3">
        <h1 className="text-2xl font-normal text-foreground">Request New Entity</h1>
        <p className="text-sm text-muted-foreground mt-1">
          Submit a request to add a new entity to our knowledge hub
        </p>
      </div>

      <div className="p-6 max-w-2xl mx-auto">
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <FormField
                control={form.control}
                name="name"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-sm">Entity Name *</FormLabel>
                    <FormControl>
                      <Input {...field} className="text-sm" />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="type"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-sm">Type</FormLabel>
                    <FormControl>
                      <Input {...field} className="text-sm" placeholder="e.g., Department, Division, etc." />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="head_person"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-sm">Head Person</FormLabel>
                    <FormControl>
                      <Input {...field} className="text-sm" />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="location"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-sm">Location</FormLabel>
                    <FormControl>
                      <Input {...field} className="text-sm" />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="contact_email"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-sm">Contact Email</FormLabel>
                    <FormControl>
                      <Input {...field} type="email" className="text-sm" />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="contact_phone"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-sm">Contact Phone</FormLabel>
                    <FormControl>
                      <Input {...field} className="text-sm" />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            <FormField
              control={form.control}
              name="address"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-sm">Address</FormLabel>
                  <FormControl>
                    <Input {...field} className="text-sm" />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

          <FormField
  control={form.control}
  name="description"
  render={({ field }) => (
    <FormItem>
      <FormLabel className="text-sm">Description</FormLabel>
      <FormControl>
        <div className="border rounded p-3">
          <RichTextEditor
            value={field.value}
            onChange={field.onChange}
          />
        </div>
      </FormControl>
      <FormMessage />
    </FormItem>
  )}
/>


            <FormField
              control={form.control}
              name="requested_by_email"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-sm">Your Email *</FormLabel>
                  <FormControl>
                    <Input {...field} type="email" className="text-sm" placeholder="Enter your contact email" />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

           <div className="space-y-4">
  <div className="flex items-center justify-between">
    <div>
      <h3 className="text-sm font-medium">Add Departments Under This Entity</h3>
      <p className="text-xs text-muted-foreground mt-1">
        Optional: Add departments that belong to this entity
      </p>
    </div>
    <Button
      type="button"
      variant="outline"
      size="sm"
      onClick={addDepartment}
      className="text-sm"
    >
      Add Department
    </Button>
  </div>

  {departments.length > 0 && (
    <ul className="space-y-2">
      {departments.map((dept, index) => (
        <li
          key={index}
          className="flex gap-3 items-start p-3 border rounded-md"
        >
          <div className="flex-1 grid grid-cols-1 md:grid-cols-2 gap-2">
           <div>
  <label className="text-xs text-muted-foreground">
    Department Name
  </label>
  <RichTextEditor
    value={dept.name}
    onChange={(val) => updateDepartment(index, "name", val)}
    placeholder="e.g., Human Resources"
    className="text-sm mt-1"
  />
</div>

            <div>
              <label className="text-xs text-muted-foreground">
                Department Head (Optional)
              </label>
              <Input
                value={dept.head}
                onChange={(e) => updateDepartment(index, "head", e.target.value)}
                placeholder="e.g., John Doe"
                className="text-sm mt-1"
              />
            </div>
          </div>
          <Button
            type="button"
            variant="ghost"
            size="sm"
            onClick={() => removeDepartment(index)}
            className="text-destructive hover:text-destructive mt-5"
          >
            Remove
          </Button>
        </li>
      ))}
    </ul>
  )}
</div>


            <div className="flex gap-4 pt-4">
              <Button type="submit" disabled={loading} className="text-sm">
                {loading ? 'Submitting...' : 'Submit Request'}
              </Button>
              <Button type="button" variant="outline" onClick={() => navigate('/')} className="text-sm">
                Cancel
              </Button>
            </div>
          </form>
        </Form>
      </div>
    </div>
  );
};