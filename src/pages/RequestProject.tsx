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
  title: z.string().min(2, 'Title must be at least 2 characters'),
  description: z.string().optional(),
  project_type: z.string().optional(),
  project_manager: z.string().optional(),
  budget_range: z.string().optional(),
  requested_by_email: z.string().email('Please enter a valid email address'),
});

type FormValues = z.infer<typeof formSchema>;

export const RequestProject = () => {
  const [loading, setLoading] = useState(false);
  const { toast } = useToast();
  const navigate = useNavigate();

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      title: '',
      description: '',
      project_type: '',
      project_manager: '',
      budget_range: '',
      requested_by_email: '',
    },
  });

  const onSubmit = async (values: FormValues) => {
    setLoading(true);
    try {
      const slug = values.title.toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, '');
      
      const { error } = await supabase
        .from('pending_projects')
        .insert({
          ...values,
          slug,
        } as any);

      if (error) throw error;

      toast({
        title: "Request submitted successfully",
        description: "Your project request has been submitted for admin approval.",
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
        <h1 className="text-2xl font-normal text-foreground">Request New Project</h1>
        <p className="text-sm text-muted-foreground mt-1">
          Submit a request to add a new project to our knowledge hub
        </p>
      </div>

      <div className="p-6 max-w-2xl mx-auto">
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <FormField
                control={form.control}
                name="title"
                render={({ field }) => (
                  <FormItem className="md:col-span-2">
                    <FormLabel className="text-sm">Project Title *</FormLabel>
                    <FormControl>
                      <Input {...field} className="text-sm" />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="project_type"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-sm">Project Type</FormLabel>
                    <FormControl>
                      <Input {...field} className="text-sm" placeholder="e.g., Research, Development, etc." />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="project_manager"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-sm">Project Manager</FormLabel>
                    <FormControl>
                      <Input {...field} className="text-sm" />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="budget_range"
                render={({ field }) => (
                  <FormItem className="md:col-span-2">
                    <FormLabel className="text-sm">Budget Range</FormLabel>
                    <FormControl>
                      <Input {...field} className="text-sm" placeholder="e.g., $100K - $500K" />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

      <FormField
                    control={form.control}
                    name="description"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-sm">Project Description</FormLabel>
                        <FormControl>
                          <RichTextEditor  value={field.value} onChange={field.onChange} />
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