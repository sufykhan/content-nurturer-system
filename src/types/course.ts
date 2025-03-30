
export interface Module {
  id?: number;
  title: string;
  lessons: string[];
  lessonContents?: string[];
  isLocked?: boolean;
  isMarkdownContent?: boolean[];
}

export interface Topic {
  id: number;
  title: string;
  description: string;
  longDescription?: string;
  image?: string;
  modules: Module[];
  category?: string;
  level?: 'beginner' | 'intermediate' | 'advanced';
  duration?: string;
  author?: string;
  enrollmentCount?: number;
  rating?: number;
}

export interface CourseContentProps {
  modules: Module[];
  activeModule: number;
  activeLesson: number;
  isAdmin: boolean;
  isEnrolled: boolean;
  onSelectLesson: (moduleIndex: number, lessonIndex: number) => void;
  onEditContent?: () => void;
  onSaveContent?: (content: string) => void;
  showSidebar?: boolean;
  onCloseSidebar?: () => void;
}

export interface LessonViewerProps {
  content: string;
  isLocked: boolean;
  isAdmin: boolean;
  onEditContent?: () => void;
  onSaveContent?: (content: string) => void;
  isMarkdownContent?: boolean;
}

export interface SidebarNavigationProps {
  modules: Module[];
  activeModuleIndex: number;
  activeLessonIndex: number;
  onSelectLesson: (moduleIndex: number, lessonIndex: number) => void;
  isAdmin?: boolean;
  onClose?: () => void;
  progress?: number;
}

export interface RichTextEditorProps {
  initialContent: string;
  onSave: (content: string) => void;
  onCancel: () => void;
  isMarkdownMode?: boolean;
}

// Content decorator interfaces
export interface ContentRenderer {
  render(content: string): string;
}

export interface ContentEditor {
  format(content: string): string;
}

export interface ContentStorage {
  save(courseId: number, moduleId: number, lessonId: number, content: string): Promise<boolean>;
  load(courseId: number, moduleId: number, lessonId: number): Promise<string>;
}
