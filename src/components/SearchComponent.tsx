import { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { Search, X, FileText, User, Building, Crown } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useSearch, SearchResult } from '@/hooks/useSearch';

export const SearchComponent = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState('');
  const { search, results, loading } = useSearch();
  const searchRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const timeoutId = setTimeout(() => {
      if (query) {
        search(query);
      }
    }, 300);

    return () => clearTimeout(timeoutId);
  }, [query, search]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (searchRef.current && !searchRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const getIcon = (type: SearchResult['type']) => {
    switch (type) {
      case 'department':
        return <Building className="w-4 h-4" />;
      case 'employee':
        return <User className="w-4 h-4" />;
      case 'article':
        return <FileText className="w-4 h-4" />;
      case 'leader':
        return <Crown className="w-4 h-4" />;
      case 'leader':
        return <Crown className="w-4 h-4" />;
      case 'leader':
        return <Crown className="w-4 h-4" />;
      default:
        return <Search className="w-4 h-4" />;
    }
  };

  const getRoute = (result: SearchResult) => {
    switch (result.type) {
      case 'department':
        return `/departments/${result.slug}`;
      case 'employee':
        return `/employees/${result.slug}`;
      case 'article':
        return `/articles/${result.slug}`;
      case 'leader':
        return `/leadership/${result.slug}`;
      default:
        return '#';
    }
  };

  const handleResultClick = () => {
    setIsOpen(false);
    setQuery('');
  };

  return (
    <div className="relative" ref={searchRef}>
      {!isOpen ? (
        <Button
          variant="ghost"
          size="sm"
          onClick={() => setIsOpen(true)}
          className="flex items-center justify-center p-1 sm:p-2"
        >
          <Search className="w-4 h-4 sm:w-4 sm:h-4" />
        </Button>
      ) : (
        <div className="absolute right-0 top-0 w-72 sm:w-80 bg-background border border-border rounded-lg shadow-lg z-50">
          <div className="p-3 sm:p-4">
            <div className="relative">
              <Input
                placeholder="Search..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                autoFocus
                className="pr-8 text-sm"
              />
              <X
                className="absolute right-2 top-2.5 w-4 h-4 text-muted-foreground cursor-pointer"
                onClick={() => {
                  setIsOpen(false);
                  setQuery('');
                }}
              />
            </div>
          </div>

          {query && (
            <div className="border-t border-border max-h-72 sm:max-h-96 overflow-y-auto">
              {loading ? (
                <div className="p-4 text-center text-muted-foreground">
                  <Search className="w-6 h-6 mx-auto mb-2 opacity-50" />
                  <p className="text-sm">Searching...</p>
                </div>
              ) : results.length > 0 ? (
                <div className="py-2">
                  {results.map((result) => (
                    <Link
                      key={`${result.type}-${result.id}`}
                      to={getRoute(result)}
                      onClick={handleResultClick}
                      className="block px-3 sm:px-4 py-2 sm:py-3 hover:bg-muted transition-colors"
                    >
                      <div className="flex items-start space-x-2 sm:space-x-3">
                        <div className="flex-shrink-0 mt-0.5 sm:mt-1 text-primary">
                          {getIcon(result.type)}
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center space-x-2 mb-1">
                            <p className="font-medium text-foreground truncate text-sm sm:text-base">
                              {result.title}
                            </p>
                            <span className="text-xs bg-primary/10 text-primary px-1.5 sm:px-2 py-0.5 rounded-full capitalize flex-shrink-0">
                              {result.type}
                            </span>
                          </div>
                          <p className="text-xs sm:text-sm text-muted-foreground line-clamp-2">
                            {result.description}
                          </p>
                          {result.metadata && (
                            <div className="text-xs text-muted-foreground mt-1">
                              {result.type === 'employee' && result.metadata.role && (
                                <span>{result.metadata.role}</span>
                              )}
                              {result.type === 'leader' && result.metadata.title && (
                                <span>{result.metadata.title}</span>
                              )}
                              {result.type === 'article' && result.metadata.author && (
                                <span>By {result.metadata.author}</span>
                              )}
                              {result.type === 'department' && result.metadata.head && (
                                <span>Head: {result.metadata.head}</span>
                              )}
                            </div>
                          )}
                        </div>
                      </div>
                    </Link>
                  ))}
                </div>
              ) : (
                <div className="p-4 text-center text-muted-foreground">
                  <Search className="w-6 sm:w-8 h-6 sm:h-8 mx-auto mb-2 opacity-50" />
                  <p className="text-sm">No results found for "{query}"</p>
                </div>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
};