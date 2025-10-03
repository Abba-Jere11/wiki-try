import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, Crown, User, Plus, Building, Users, FileText, LogOut, Home, ChevronDown, X, Bell } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@/components/ui/collapsible';
import { SearchComponent } from '@/components/SearchComponent';
import { RequestButton } from '@/components/RequestButton';
import { AdminNotifications } from '@/components/AdminNotifications';
import { useAuth } from '@/hooks/useAuth';
import LogoLogin from './logo-login';

export const Navigation = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isAdminMenuOpen, setIsAdminMenuOpen] = useState(false);
  const location = useLocation();
  const { user, signOut } = useAuth();

  const isActivePage = (path: string) => location.pathname === path;

  const mainNavItems = [
    { label: 'Home', path: '/', icon: Home },
    // { label: 'Departments', path: '/departments', icon: Building },
    // { label: 'Thinklab Family', path: '/employees', icon: Users },
    // { label: 'Leadership', path: '/leadership', icon: Crown },
    // { label: 'Articles', path: '/articles', icon: FileText },
    
  ];

  const adminActions = [
    { label: 'Dashboard', icon: User, path: '/admin/dashboard' },
    { label: 'Add Article', icon: FileText, path: '/admin/add-article' },
    { label: 'Add Employee', icon: Users, path: '/admin/add-employee' },
    { label: 'Add Leader', icon: Crown, path: '/admin/add-leader' },
    { label: 'Add Department', icon: Building, path: '/admin/add-department' },
     { label: 'Approvals', icon: Bell, path: '/admin/approvals' },
  ];

  return (
    <nav className="bg-background border-b border-border shadow-sm sticky top-0 z-50 py-2 sm:py-4">
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-12 sm:h-16">
          {/* Logo - smaller on mobile */}
          <Link to="/" className="flex items-center space-x-2 flex-shrink-0">
            <div className="scale-75 sm:scale-100 origin-left self-start">
              <LogoLogin />
            </div>


          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-5 flex-1 justify-end">
            {mainNavItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className={`flex items-center space-x-2 px-3 py-2 text-sm font-medium transition-colors rounded-md ${
                  isActivePage(item.path)
                    ? 'text-primary hover:bg-primary/10'
                    : 'text-muted-foreground hover:text-foreground hover:bg-muted'
                }`}
              >
                <item.icon className="w-4 h-4" />
                <span>{item.label}</span>
              </Link>
            ))}
          </div>

          {/* Right side controls */}
          <div className="flex items-center space-x-1 sm:space-x-2 flex-shrink-0">
            {/* Search - always visible */}
            <div className="flex items-center">
              <SearchComponent />
            </div>

            {/* Admin or Public User Controls - hidden on mobile */}
            {user ? (
              <div className="hidden lg:flex items-center space-x-2">
                <AdminNotifications />
                
                {/* Admin Actions Dropdown */}
                <Collapsible open={isAdminMenuOpen} onOpenChange={setIsAdminMenuOpen}>
                  <CollapsibleTrigger asChild>
                    <Button variant="outline" size="sm" className="flex items-center space-x-1">
                      <Plus className="w-4 h-4" />
                      <span>Admin</span>
                      <ChevronDown className={`w-3 h-3 transition-transform ${isAdminMenuOpen ? 'rotate-180' : ''}`} />
                    </Button>
                  </CollapsibleTrigger>
                  <CollapsibleContent className="absolute right-0 mt-2 w-48 bg-background border rounded-md shadow-lg z-50">
                    <div className="py-1">
                      {adminActions.map((action) => (
                        <Link
                          key={action.path}
                          to={action.path}
                          className="flex items-center space-x-2 px-4 py-2 text-sm hover:bg-muted transition-colors"
                          onClick={() => setIsAdminMenuOpen(false)}
                        >
                          <action.icon className="w-4 h-4" />
                          <span>{action.label}</span>
                        </Link>
                      ))}
                    </div>
                  </CollapsibleContent>
                </Collapsible>

                <Button
                  variant="ghost"
                  size="sm"
                  onClick={signOut}
                  className="text-destructive hover:text-destructive"
                >
                  <LogOut className="w-4 h-4" />
                </Button>
              </div>
            ) : (
              <div className="hidden sm:flex items-center space-x-2">
                <RequestButton />
                <Link to="/auth">
                  <Button variant="outline" size="sm" className="flex items-center space-x-1">
                    <User className="w-4 h-4" />
                    <span className="hidden md:inline">Admin Login</span>
                    <span className="md:hidden">Login</span>
                  </Button>
                </Link>
              </div>
            )}

            {/* Mobile Menu Button */}
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="lg:hidden h-9 w-9 p-0 flex items-center justify-center"
            >
              {isMobileMenuOpen ? (
                <X className="w-5 h-5" />
              ) : (
                <Menu className="w-5 h-5" />
              )}
            </Button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="lg:hidden border-t border-border py-4 space-y-2">
            {/* Mobile Navigation */}
            <div className="space-y-1">
              {mainNavItems.map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`flex items-center space-x-3 px-3 py-2 text-sm font-medium transition-colors rounded-md ${
                    isActivePage(item.path)
                      ? 'text-primary bg-primary/10'
                      : 'text-muted-foreground hover:text-foreground hover:bg-muted'
                  }`}
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  <item.icon className="w-4 h-4" />
                  <span>{item.label}</span>
                </Link>
              ))}
            </div>

            {/* Mobile Admin Actions */}
            {user && (
              <div className="border-t border-border pt-4 mt-4">
                <div className="px-3 py-2 text-sm font-medium text-muted-foreground">
                  Admin Actions
                </div>
                {adminActions.map((action) => (
                  <Link
                    key={action.path}
                    to={action.path}
                    className="flex items-center space-x-3 px-3 py-2 text-sm text-muted-foreground hover:text-foreground hover:bg-muted rounded-md"
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    <action.icon className="w-4 h-4" />
                    <span>{action.label}</span>
                  </Link>
                ))}
                <button
                  onClick={() => {
                    signOut();
                    setIsMobileMenuOpen(false);
                  }}
                  className="flex items-center space-x-3 px-3 py-2 text-sm text-destructive hover:text-destructive/80 rounded-md w-full text-left"
                >
                  <LogOut className="w-4 h-4" />
                  <span>Logout</span>
                </button>
              </div>
            )}
            
            {/* Mobile Public User Actions */}
            {!user && (
              <div className="border-t border-border pt-4 mt-4 space-y-2 sm:hidden">
                <div className="px-3">
                  <RequestButton />
                </div>
                <Link
                  to="/auth"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="flex items-center space-x-3 px-3 py-2 text-sm text-muted-foreground hover:text-foreground hover:bg-muted rounded-md"
                >
                  <User className="w-4 h-4" />
                  <span>Admin Login</span>
                </Link>
              </div>
            )}
          </div>
        )}
      </div>
    </nav>
  );
};