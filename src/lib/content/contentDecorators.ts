import MarkdownIt from 'markdown-it';
import hljs from 'highlight.js';
import 'highlight.js/styles/github.css'; // You can choose different styles
import { ContentRenderer, ContentEditor, ContentStorage } from '@/types/course';
import { httpClient } from '@/lib/api/httpClient';

// Base content renderer
export class BaseContentRenderer implements ContentRenderer {
  render(content: string): string {
    return content;
  }
}

// HTML Content renderer
export class HtmlContentRenderer extends BaseContentRenderer {
  render(content: string): string {
    // Ensure HTML content is returned as-is without modification
    return content || ''; // Ensure we always return a string
  }
}

// Markdown Content renderer
export class MarkdownContentRenderer extends BaseContentRenderer {
  render(content: string): string {
    try {
      if (!content) return '';
      
      // Configure markdown-it
      const md = new MarkdownIt({
        html: true,
        breaks: true,
        linkify: true,
        typographer: true,
        highlight: function(code, lang) {
          if (lang && hljs.getLanguage(lang)) {
            try {
              return hljs.highlight(code, { language: lang, ignoreIllegals: true }).value;
            } catch (error) {
              console.error('Error highlighting code:', error);
            }
          }
          return hljs.highlightAuto(code).value;
        }
      });
      
      return md.render(content);
    } catch (error) {
      console.error('Error parsing markdown:', error);
      return `<p class="text-red-500">Error rendering markdown: ${error instanceof Error ? error.message : 'Unknown error'}</p>`;
    }
  }
}

// Content editor implementations
export class BaseContentEditor implements ContentEditor {
  format(content: string): string {
    return content;
  }
}

export class HtmlContentEditor extends BaseContentEditor {
  format(content: string): string {
    return content; // No special formatting for HTML
  }
}

export class MarkdownContentEditor extends BaseContentEditor {
  format(content: string): string {
    return content; // Markdown is edited as-is
  }
}

// Content storage implementations
export class ApiContentStorage implements ContentStorage {
  async save(courseId: number, moduleId: number, lessonId: number, content: string): Promise<boolean> {
    try {
      const response = await httpClient.put<{ success: boolean }>(
        `/courses/${courseId}/modules/${moduleId}/lessons/${lessonId}/content`,
        { content }
      );
      return response.data?.success || false;
    } catch (error) {
      console.error('Error saving content:', error);
      return false;
    }
  }

  async load(courseId: number, moduleId: number, lessonId: number): Promise<string> {
    try {
      const response = await httpClient.get<{ content: string }>(
        `/courses/${courseId}/modules/${moduleId}/lessons/${lessonId}/content`
      );
      return response.data?.content || '';
    } catch (error) {
      console.error('Error loading content:', error);
      return '';
    }
  }
}

// Content service that combines renderer, editor and storage
export class ContentService {
  private renderer: ContentRenderer;
  private editor: ContentEditor;
  private storage: ContentStorage;

  constructor(
    renderer: ContentRenderer = new BaseContentRenderer(),
    editor: ContentEditor = new BaseContentEditor(),
    storage: ContentStorage = new ApiContentStorage()
  ) {
    this.renderer = renderer;
    this.editor = editor;
    this.storage = storage;
  }

  setRenderer(renderer: ContentRenderer): void {
    this.renderer = renderer;
  }

  setEditor(editor: ContentEditor): void {
    this.editor = editor;
  }

  setStorage(storage: ContentStorage): void {
    this.storage = storage;
  }

  render(content: string): string {
    return this.renderer.render(content || '');
  }

  format(content: string): string {
    return this.editor.format(content);
  }

  async save(courseId: number, moduleId: number, lessonId: number, content: string): Promise<boolean> {
    return await this.storage.save(courseId, moduleId, lessonId, content);
  }

  async load(courseId: number, moduleId: number, lessonId: number): Promise<string> {
    return await this.storage.load(courseId, moduleId, lessonId);
  }
}

// Factory to create content service based on content type
export class ContentServiceFactory {
  static createForContentType(isMarkdown: boolean): ContentService {
    const service = new ContentService();
    
    if (isMarkdown) {
      service.setRenderer(new MarkdownContentRenderer());
      service.setEditor(new MarkdownContentEditor());
    } else {
      service.setRenderer(new HtmlContentRenderer());
      service.setEditor(new HtmlContentEditor());
    }
    
    return service;
  }
}
