import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { UserPlus, FileText, Plus } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export function RequestButton() {
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();

  const handleEmployeeRequest = () => {
    setOpen(false);
    navigate('/request/employee');
  };

  const handleArticleRequest = () => {
    setOpen(false);
    navigate('/request/article');
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button variant="outline" className="gap-2">
          <Plus className="w-4 h-4" />
          Request to Add
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>What would you like to add?</DialogTitle>
          <DialogDescription>
            Submit a request to add content. An admin will review and approve your submission.
          </DialogDescription>
        </DialogHeader>
        <div className="grid gap-4 py-4">
          <Card 
            className="cursor-pointer hover:bg-accent transition-colors"
            onClick={handleEmployeeRequest}
          >
            <CardHeader className="pb-3">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-primary/10 rounded-lg">
                  <UserPlus className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <CardTitle className="text-base">Be Part Of The Family</CardTitle>
                  <CardDescription className="text-sm">
                    Request to join the organization directory
                  </CardDescription>
                </div>
              </div>
            </CardHeader>
          </Card>
          
          <Card 
            className="cursor-pointer hover:bg-accent transition-colors"
            onClick={handleArticleRequest}
          >
            <CardHeader className="pb-3">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-primary/10 rounded-lg">
                  <FileText className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <CardTitle className="text-base">Add an Article</CardTitle>
                  <CardDescription className="text-sm">
                    Submit an article for publication
                  </CardDescription>
                </div>
              </div>
            </CardHeader>
          </Card>
        </div>
      </DialogContent>
    </Dialog>
  );
}