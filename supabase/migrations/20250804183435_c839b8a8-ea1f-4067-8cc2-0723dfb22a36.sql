-- Create storage policies for employee-avatars bucket to allow public uploads
CREATE POLICY "Allow public uploads to employee avatars" 
ON storage.objects 
FOR INSERT 
WITH CHECK (bucket_id = 'employee-avatars');

CREATE POLICY "Allow public access to employee avatars" 
ON storage.objects 
FOR SELECT 
USING (bucket_id = 'employee-avatars');

CREATE POLICY "Allow public updates to employee avatars" 
ON storage.objects 
FOR UPDATE 
USING (bucket_id = 'employee-avatars');

CREATE POLICY "Allow public deletes from employee avatars" 
ON storage.objects 
FOR DELETE 
USING (bucket_id = 'employee-avatars');