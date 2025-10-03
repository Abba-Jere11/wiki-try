import { Navigation } from './Navigation';
// import { WikiSidebar } from './WikiSidebar';

interface LayoutProps {
  children: React.ReactNode;
  showSidebar?: boolean;
}

export const Layout = ({ children, showSidebar = true }: LayoutProps) => {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <div className="flex">
       
        
        <main className={`flex-1 ${showSidebar ? 'ml-0' : ''} p-4 lg:p-6`}>
          {children}
        </main>
      </div>
    </div>
  );
};