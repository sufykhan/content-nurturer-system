export interface Lesson {
  id: string;
  title: string;
  content: string;
  isMarkdownContent: boolean;
  order: number;
}

export interface Module {
  id: string;
  title: string;
  description?: string;
  lessons: Lesson[];
  isLocked: boolean;
  order: number;
}

export interface Topic {
  id: string;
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

export interface ContentEditorProps {
  content: string;
  isMarkdownMode: boolean;
  onSave: (content: string) => void;
  onCancel: () => void;
}

export interface CourseNavigationProps {
  modules: Module[];
  activeModuleIndex: number;
  activeLessonIndex: number;
  onSelectLesson: (moduleIndex: number, lessonIndex: number) => void;
  isAdmin: boolean;
  isEnrolled: boolean;
}

export interface CourseLayoutProps extends CourseNavigationProps {
  onEditContent?: () => void;
  onSaveContent?: (content: string) => void;
  onUpdateModule?: (moduleId: string, updates: {title?: string; description?: string}) => void;
  showSidebar?: boolean;
  onCloseSidebar?: () => void;
}

export interface ContentViewerProps {
  content: string;
  isLocked: boolean;
  isAdmin: boolean;
  isMarkdownContent: boolean;
  onEditContent?: () => void;
  onSaveContent?: (content: string) => void;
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
  onUpdateModule?: (moduleId: string, updates: {title?: string; description?: string}) => void;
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

export interface ModuleFormData {
  title: string;
  description?: string;
  isLocked: boolean;
}

export interface LessonFormData {
  title: string;
  content?: string;
  isMarkdownContent: boolean;
}

export interface CourseManagerProps {
  courseId: string;
  onModuleCreated?: (module: Module) => void;
  onLessonCreated?: (moduleId: string, lesson: Lesson) => void;
  onModuleUpdated?: (module: Module) => void;
  onLessonUpdated?: (moduleId: string, lesson: Lesson) => void;
  onModuleDeleted?: (moduleId: string) => void;
  onLessonDeleted?: (moduleId: string, lessonId: string) => void;
}

export interface DragItem {
  id: string;
  type: string;
  index: number;
}

export interface DSAProblem {
  id: string;
  title: string;
  difficulty: 'Easy' | 'Medium' | 'Hard';
  description: string;
  examples: string;
  codeTemplate: string;
  codeTemplates?: {
    [key: string]: string;
  };
  language: string;
  status: 'completed' | 'timed' | 'incomplete';
  testCases: TestCase[];
  patternHint?: string;
  solutionSteps: SolutionStep[];
}

export interface SolutionStep {
  stepNumber: number;
  title: string;
  content: string;
  options?: string[];
  code?: string;
  codeSamples?: {
    [key: string]: string;
  };
  explanation?: string;
  hint?: string;
  isInteractive?: boolean;
}

export interface TestCase {
  input: string;
  expectedOutput: string;
}

export interface StepContentData {
  title: string;
  content: string;
  options?: string[];
  code?: string;
  codeSamples?: {
    [key: string]: string;
  };
  explanation?: string;
  hint?: string;
}
