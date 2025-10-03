import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm, useFieldArray } from 'react-hook-form';
import * as z from 'zod';
import { Button } from '@/components/ui/button';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { useToast } from '@/hooks/use-toast';
import { supabase } from '@/integrations/supabase/client';

import { RichTextEditor } from '@/components/wiki/RichTextEditor';

// Schema with content_sections as array of objects
const formSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  type: z.string().optional(),
  description: z.string().optional(),
  website: z.string().optional(),
  contact_email: z.string().email().optional().or(z.literal('')),
  contact_phone: z.string().optional(),
  partnership_type: z.string().optional(),
  requested_by_email: z.string().email('Please enter a valid email address'),
  content_sections: z
    .array(
      z.object({
        title: z.string().min(1, 'Section title required'),
        content: z.string().min(1, 'Section content required'),
      })
    )
    .optional(),
});

type FormValues = z.infer<typeof formSchema>;

export const RequestPartner = () => {
  const [loading, setLoading] = useState(false);
  const { toast } = useToast();
  const navigate = useNavigate();

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: '',
      type: '',
      description: '',
      website: '',
      contact_email: '',
      contact_phone: '',
      partnership_type: '',
      requested_by_email: '',
      content_sections: [],
    },
  });

  const { fields, append, remove } = useFieldArray({
    control: form.control,
    name: 'content_sections',
  });

  const onSubmit = async (values: FormValues) => {
    setLoading(true);
    try {
      const slug = values.name
        .toLowerCase()
        .replace(/\s+/g, '-')
        .replace(/[^a-z0-9-]/g, '');

      const { error } = await supabase.from('pending_partners').insert({
        ...values,
        slug,
        content_sections: values.content_sections || [],
      });

      if (error) throw error;

      toast({
        title: 'Request submitted successfully',
        description: 'Your partner request has been submitted for admin approval.',
      });

      navigate('/');
    } catch (error: any) {
      toast({
        title: 'Error',
        description: error.message || 'Failed to submit request',
        variant: 'destructive',
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full">
      <div className="border-b bg-background px-4 py-3">
        <h1 className="text-2xl font-normal text-foreground">Request New Partner</h1>
        <p className="text-sm text-muted-foreground mt-1">
          Submit a request to add a new partner to our knowledge hub
        </p>
      </div>

      <div className="p-6 max-w-3xl mx-auto">
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
            {/* Basic Fields */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <FormField
                control={form.control}
                name="name"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Partner Name *</FormLabel>
                    <FormControl>
                      <Input {...field} />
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
                    <FormLabel>Type</FormLabel>
                    <FormControl>
                      <Input {...field} placeholder="e.g., Strategic, Technology" />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="partnership_type"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Partnership Type</FormLabel>
                    <FormControl>
                      <Input {...field} placeholder="e.g., Joint Venture, MOU" />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="website"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Website</FormLabel>
                    <FormControl>
                      <Input {...field} placeholder="https://..." />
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
                    <FormLabel>Contact Email</FormLabel>
                    <FormControl>
                      <Input {...field} type="email" />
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
                    <FormLabel>Contact Phone</FormLabel>
                    <FormControl>
                      <Input {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            {/* Rich Text Description */}
            <FormField
              control={form.control}
              name="description"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Description</FormLabel>
                  <FormControl>
                    <RichTextEditor  value={field.value} onChange={field.onChange} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            



            {/* Dynamic Content Sections */}
            <div className="space-y-4">
              <h2 className="text-lg font-semibold">Content Sections</h2>
              {fields.map((section, index) => (
                <div key={section.id} className="border rounded-lg p-4 space-y-4">
                  <FormField
                    control={form.control}
                    name={`content_sections.${index}.title`}
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Section Title</FormLabel>
                        <FormControl>
                          <Input {...field} placeholder="Enter section title" />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name={`content_sections.${index}.content`}
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Section Content</FormLabel>
                        <FormControl>
                          <RichTextEditor value={field.value} onChange={field.onChange} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <Button type="button" variant="destructive" onClick={() => remove(index)}>
                    Remove Section
                  </Button>
                </div>
              ))}

              <Button
                type="button"
                variant="outline"
                onClick={() => append({ title: '', content: '' })}
              >
                + Add Section
              </Button>
            </div>

            {/* Requested By */}
            <FormField
              control={form.control}
              name="requested_by_email"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Your Email *</FormLabel>
                  <FormControl>
                    <Input {...field} type="email" placeholder="Enter your contact email" />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            {/* Actions */}
            <div className="flex gap-4 pt-4">
              <Button type="submit" disabled={loading}>
                {loading ? 'Submitting...' : 'Submit Request'}
              </Button>
              <Button type="button" variant="outline" onClick={() => navigate('/')}>
                Cancel
              </Button>
            </div>
          </form>
        </Form>
      </div>
    </div>
  );
};
