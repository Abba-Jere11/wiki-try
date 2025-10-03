-- Create table for pending employee requests
CREATE TABLE public.pending_employee_requests (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  role TEXT NOT NULL,
  department TEXT NOT NULL,
  department_id UUID,
  email TEXT NOT NULL,
  phone TEXT,
  start_date DATE,
  location TEXT,
  bio TEXT,
  image TEXT,
  slug TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'approved', 'rejected')),
  requested_by_email TEXT,
  admin_notes TEXT,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Create table for pending article requests
CREATE TABLE public.pending_article_requests (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  title TEXT NOT NULL,
  content TEXT NOT NULL,
  author TEXT NOT NULL,
  category TEXT DEFAULT 'news',
  excerpt TEXT,
  featured BOOLEAN DEFAULT false,
  published_date DATE DEFAULT CURRENT_DATE,
  slug TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'approved', 'rejected')),
  requested_by_email TEXT,
  admin_notes TEXT,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Enable Row Level Security
ALTER TABLE public.pending_employee_requests ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.pending_article_requests ENABLE ROW LEVEL SECURITY;

-- Create policies for pending employee requests
CREATE POLICY "Anyone can create employee requests" 
ON public.pending_employee_requests 
FOR INSERT 
WITH CHECK (true);

CREATE POLICY "Authenticated users can view employee requests" 
ON public.pending_employee_requests 
FOR SELECT 
USING (true);

CREATE POLICY "Authenticated users can update employee requests" 
ON public.pending_employee_requests 
FOR UPDATE 
USING (true);

CREATE POLICY "Authenticated users can delete employee requests" 
ON public.pending_employee_requests 
FOR DELETE 
USING (true);

-- Create policies for pending article requests
CREATE POLICY "Anyone can create article requests" 
ON public.pending_article_requests 
FOR INSERT 
WITH CHECK (true);

CREATE POLICY "Authenticated users can view article requests" 
ON public.pending_article_requests 
FOR SELECT 
USING (true);

CREATE POLICY "Authenticated users can update article requests" 
ON public.pending_article_requests 
FOR UPDATE 
USING (true);

CREATE POLICY "Authenticated users can delete article requests" 
ON public.pending_article_requests 
FOR DELETE 
USING (true);

-- Create triggers for automatic timestamp updates
CREATE TRIGGER update_pending_employee_requests_updated_at
BEFORE UPDATE ON public.pending_employee_requests
FOR EACH ROW
EXECUTE FUNCTION public.update_updated_at_column();

CREATE TRIGGER update_pending_article_requests_updated_at
BEFORE UPDATE ON public.pending_article_requests
FOR EACH ROW
EXECUTE FUNCTION public.update_updated_at_column();