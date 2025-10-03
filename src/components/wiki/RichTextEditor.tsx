import { useState, useRef, useCallback } from "react";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useSearch } from "@/hooks/useSearch";
import { cn } from "@/lib/utils";
import { User, Building, FileText, Crown } from "lucide-react";

interface MentionSuggestion {
  id: string;
  title: string;
  type: 'employee' | 'leader' | 'department' | 'article';
  slug: string;
}

interface RichTextEditorProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  className?: string;
}

export function RichTextEditor({ value, onChange, placeholder, className }: RichTextEditorProps) {
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [mentionQuery, setMentionQuery] = useState("");
  const [mentionStart, setMentionStart] = useState(0);
  const [selectedIndex, setSelectedIndex] = useState(0);
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const { search, results, loading } = useSearch();

  const handleTextChange = useCallback((e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const newValue = e.target.value;
    const cursorPosition = e.target.selectionStart;
    
    onChange(newValue);
    
    // Check for @ mention
    const beforeCursor = newValue.substring(0, cursorPosition);
    const mentionMatch = beforeCursor.match(/@(\w*)$/);
    
    if (mentionMatch) {
      const query = mentionMatch[1];
      setMentionQuery(query);
      setMentionStart(cursorPosition - mentionMatch[0].length);
      setShowSuggestions(true);
      setSelectedIndex(0);
      
      if (query.length > 0) {
        search(query);
      }
    } else {
      setShowSuggestions(false);
    }
  }, [onChange, search]);

  const insertMention = useCallback((suggestion: MentionSuggestion) => {
    if (!textareaRef.current) return;
    
    const beforeMention = value.substring(0, mentionStart);
    const afterMention = value.substring(textareaRef.current.selectionStart);
    const mentionText = `@${suggestion.type}:${suggestion.slug}`;
    
    const newValue = beforeMention + mentionText + afterMention;
    onChange(newValue);
    
    setShowSuggestions(false);
    
    // Focus back to textarea and position cursor
    setTimeout(() => {
      if (textareaRef.current) {
        const newPosition = beforeMention.length + mentionText.length;
        textareaRef.current.focus();
        textareaRef.current.setSelectionRange(newPosition, newPosition);
      }
    }, 0);
  }, [value, mentionStart, onChange]);

  const handleKeyDown = useCallback((e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (!showSuggestions) return;
    
    const suggestions = results.map(result => ({
      id: result.id,
      title: result.title,
      type: result.type as MentionSuggestion['type'],
      slug: result.slug
    }));
    
    switch (e.key) {
      case 'ArrowDown':
        e.preventDefault();
        setSelectedIndex(prev => Math.min(prev + 1, suggestions.length - 1));
        break;
      case 'ArrowUp':
        e.preventDefault();
        setSelectedIndex(prev => Math.max(prev - 1, 0));
        break;
      case 'Enter':
        e.preventDefault();
        if (suggestions[selectedIndex]) {
          insertMention(suggestions[selectedIndex]);
        }
        break;
      case 'Escape':
        setShowSuggestions(false);
        break;
    }
  }, [showSuggestions, results, selectedIndex, insertMention]);

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'employee':
        return <User className="h-3 w-3" />;
      case 'leader':
        return <Crown className="h-3 w-3" />;
      case 'department':
        return <Building className="h-3 w-3" />;
      case 'article':
        return <FileText className="h-3 w-3" />;
      default:
        return null;
    }
  };

  const suggestions = results.map(result => ({
    id: result.id,
    title: result.title,
    type: result.type as MentionSuggestion['type'],
    slug: result.slug
  }));

  return (
    <div className="relative">
      <Textarea
        ref={textareaRef}
        value={value}
        onChange={handleTextChange}
        onKeyDown={handleKeyDown}
        placeholder={placeholder}
        className={cn("min-h-[100px]", className)}
      />
      
      {showSuggestions && (suggestions.length > 0 || loading) && (
        <Card className="absolute z-10 mt-1 w-full max-w-sm shadow-lg">
          <CardContent className="p-2">
            {loading ? (
              <div className="text-sm text-muted-foreground p-2">
                Searching...
              </div>
            ) : (
              <div className="space-y-1">
                {suggestions.slice(0, 5).map((suggestion, index) => (
                  <Button
                    key={suggestion.id}
                    variant="ghost"
                    size="sm"
                    className={cn(
                      "w-full justify-start h-auto p-2",
                      index === selectedIndex && "bg-accent"
                    )}
                    onClick={() => insertMention(suggestion)}
                  >
                    <div className="flex items-center gap-2">
                      {getTypeIcon(suggestion.type)}
                      <div className="flex flex-col items-start">
                        <span className="text-sm font-medium">{suggestion.title}</span>
                        <Badge variant="outline" className="text-xs">
                          {suggestion.type}
                        </Badge>
                      </div>
                    </div>
                  </Button>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      )}
    </div>
  );
}