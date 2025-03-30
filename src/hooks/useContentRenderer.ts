
import { useState } from 'react';
import MarkdownIt from 'markdown-it';
import hljs from 'highlight.js';
import { ContentServiceFactory } from '@/lib/content/contentDecorators';

interface UseContentRendererProps {
  isMarkdownMode: boolean;
}

export const useContentRenderer = ({ isMarkdownMode }: UseContentRendererProps) => {
  const md = new MarkdownIt({
    html: true,
    breaks: true,
    linkify: true,
    typographer: true,
    highlight: function(str, lang) {
      if (lang && hljs.getLanguage(lang)) {
        try {
          return hljs.highlight(str, { language: lang, ignoreIllegals: true }).value;
        } catch (error) {
          console.error('Error highlighting code:', error);
        }
      }
      return hljs.highlightAuto(str).value;
    }
  });

  const renderContent = (content: string): string => {
    if (!content || content.trim() === '') {
      return '';
    }

    if (isMarkdownMode) {
      try {
        return md.render(content);
      } catch (error) {
        console.error('Error rendering markdown:', error);
        return `<p class="text-red-500">Error rendering markdown: ${error instanceof Error ? error.message : 'Unknown error'}</p>`;
      }
    } else {
      return content; // HTML content is returned as-is
    }
  };

  const renderWithContentService = (content: string, isMarkdownContent: boolean): string => {
    const contentService = ContentServiceFactory.createForContentType(isMarkdownContent);
    try {
      return contentService.render(content || '');
    } catch (error) {
      console.error("Error rendering content:", error);
      return content || '';
    }
  };

  return {
    renderContent,
    renderWithContentService
  };
};
