import { ReactNode } from "react";
import { Link } from "react-router-dom";

interface WikiLinkParserProps {
  text: string;
  className?: string;
}

export function WikiLinkParser({ text, className }: WikiLinkParserProps) {
  const mentionRegex = /@(family|employee|department|article|leader|website):([\w\-./:#@?&=%]+)/g;
  const urlRegex = /https?:\/\/[^\s<>"{}|\\^`[\]]+/g;

  const parseText = (text: string): ReactNode[] => {
    const elements: ReactNode[] = [];
    const tempElements: { start: number; end: number; element: ReactNode }[] = [];
    let match;

    // Process @mentions
    while ((match = mentionRegex.exec(text)) !== null) {
      const [fullMatch, type, slug] = match;
      const linkPath = getLinkPath(type, slug);
      const isExternal = type === "website";

      const linkElement = isExternal ? (
        <a
          key={`${type}-${slug}-${match.index}`}
          href={linkPath}
          target="_blank"
          rel="noopener noreferrer"
          className="text-red-600 hover:underline mx-1"
        >
          {slug.replace(/https?:\/\//, "").replace(/\/$/, "")}
        </a>
      ) : (
        <Link
          key={`${type}-${slug}-${match.index}`}
          to={linkPath}
          className="text-red-600 hover:underline mx-1"
        >
          {slug.replace(/-/g, " ")}
        </Link>
      );

      tempElements.push({
        start: match.index,
        end: match.index + fullMatch.length,
        element: linkElement,
      });
    }

    // Process raw URLs
    mentionRegex.lastIndex = 0;
    urlRegex.lastIndex = 0;
    let urlMatch;
    while ((urlMatch = urlRegex.exec(text)) !== null) {
      const isAlreadyMention = tempElements.some(
        (el) => urlMatch.index >= el.start && urlMatch.index < el.end
      );

      if (!isAlreadyMention) {
        const url = urlMatch[0];
        const linkElement = (
          <a
            key={`url-${urlMatch.index}`}
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            className="text-red-600 hover:underline"
          >
            {url.replace(/https?:\/\//, "").replace(/\/$/, "")}
          </a>
        );

        tempElements.push({
          start: urlMatch.index,
          end: urlMatch.index + url.length,
          element: linkElement,
        });
      }
    }

    // Build final array
    tempElements.sort((a, b) => a.start - b.start);
    let lastIndex = 0;
    tempElements.forEach((item) => {
      if (item.start > lastIndex) {
        elements.push(text.substring(lastIndex, item.start));
      }
      elements.push(item.element);
      lastIndex = item.end;
    });
    if (lastIndex < text.length) {
      elements.push(text.substring(lastIndex));
    }

    return elements;
  };

  const getLinkPath = (type: string, slug: string): string => {
    switch (type) {
      case "family":
      case "employee":
        return `/employees/${slug}`;
      case "department":
        return `/departments/${slug}`;
      case "article":
        return `/articles/${slug}`;
      case "leader":
        return `/leadership/${slug}`;
      case "website":
        return slug.startsWith("http") ? slug : `https://${slug}`;
      default:
        return "#";
    }
  };

  return <span className={className}>{parseText(text)}</span>;
}
