
import { marked } from 'marked';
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
    return content; // HTML content is rendered as-is
  }
}

// Markdown Content renderer
export class MarkdownContentRenderer extends BaseContentRenderer {
  render(content: string): string {
    try {
      // Configure marked options to handle code blocks properly
      marked.setOptions({
        breaks: true,
        gfm: true,
        headerIds: true,
        headerPrefix: '',
        mangle: true,
        pedantic: false,
        sanitize: false,
        silent: false,
        smartLists: true,
        smartypants: false,
        xhtml: false,
        highlight: function(code, lang) {
          // This is where you could integrate with a syntax highlighter like highlight.js
          // For now, just return the code as-is
          return code;
        }
      });
      
      // Use synchronous parsing to ensure we return a string
      return marked.parse(content, { async: false }) as string;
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
    return this.renderer.render(content);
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
