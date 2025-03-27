
import React, { useState } from 'react';
import { useParams } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Clock, Users, BookOpen, Award, Calendar } from 'lucide-react';
import { SidebarProvider } from '@/components/ui/sidebar';
import ModuleSidebar from './ModuleSidebar';
import ContentViewer from './ContentViewer';
import { apiService } from '@/lib/api';

// Rich text sample content with various formatting elements
const richTextExamples = {
  heading: `
    <h1>Headings and Typography</h1>
    <h2>Secondary Heading (H2)</h2>
    <h3>Tertiary Heading (H3)</h3>
    <p>Regular paragraph text with <strong>bold text</strong>, <em>italic text</em>, and <u>underlined text</u>.</p>
    <blockquote>This is a blockquote for important notes or quotes from sources.</blockquote>
  `,
  lists: `
    <h2>Lists and Organization</h2>
    <p>Unordered list:</p>
    <ul>
      <li>First item with <a href="#">link</a></li>
      <li>Second item with <code>inline code</code></li>
      <li>Third item with <strong>emphasis</strong></li>
    </ul>
    <p>Ordered list:</p>
    <ol>
      <li>First step in the process</li>
      <li>Second step in the process</li>
      <li>Third step with nested list:
        <ul>
          <li>Sub-item one</li>
          <li>Sub-item two</li>
        </ul>
      </li>
    </ol>
  `,
  code: `
    <h2>Code Examples</h2>
    <p>Here's a code snippet in Java:</p>
    <pre><code>@SpringBootApplication
public class Application {
    public static void main(String[] args) {
        SpringApplication.run(Application.class, args);
    }
    
    @Bean
    public CommandLineRunner commandLineRunner(ApplicationContext ctx) {
        return args -> {
            System.out.println("Beans provided by Spring Boot:");
            Arrays.stream(ctx.getBeanDefinitionNames())
                  .sorted()
                  .forEach(System.out::println);
        };
    }
}</code></pre>
  `,
  tables: `
    <h2>Tabular Data</h2>
    <table>
      <thead>
        <tr>
          <th>Annotation</th>
          <th>Purpose</th>
          <th>Example</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td>@Controller</td>
          <td>Mark class as web controller</td>
          <td><code>@Controller public class WebController {}</code></td>
        </tr>
        <tr>
          <td>@RestController</td>
          <td>Mark class as REST API controller</td>
          <td><code>@RestController public class ApiController {}</code></td>
        </tr>
        <tr>
          <td>@RequestMapping</td>
          <td>Map web requests to handler methods</td>
          <td><code>@RequestMapping("/api/users")</code></td>
        </tr>
      </tbody>
    </table>
  `,
  media: `
    <h2>Media and Visuals</h2>
    <p>Images can be embedded within lessons:</p>
    <img src="https://images.unsplash.com/photo-1461749280684-dccba630e2f6?q=80&w=500&auto=format&fit=crop" alt="Coding on a laptop" />
    <p>Videos can be embedded as well through iframes.</p>
  `
};

const topicsData = [
  {
    id: 1,
    title: "Introduction to Spring Boot",
    description: "Learn the fundamentals of Spring Boot framework, including dependency injection, auto-configuration, and building RESTful APIs.",
    longDescription: `
      # Introduction to Spring Boot

      Spring Boot is a popular framework for building Java applications. It simplifies the development process by providing default configurations and reducing boilerplate code.

      ## What you'll learn
      
      - Understanding Spring Boot's core features
      - Setting up your development environment
      - Implementing dependency injection
      - Creating RESTful APIs
      - Working with databases using Spring Data
      - Testing Spring Boot applications
      
      ## Prerequisites
      
      - Basic knowledge of Java programming
      - Familiarity with object-oriented concepts
      - Understanding of REST architectural principles
    `,
    category: "Java",
    students: 1245,
    duration: "4 weeks",
    image: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?q=80&w=1000&auto=format&fit=crop",
    instructor: "John Smith",
    lastUpdated: "2023-11-15",
    modules: [
      {
        title: "Getting Started with Spring Boot",
        lessons: ["Introduction to Spring Framework", "Setting Up Development Environment", "Your First Spring Boot Application", "Rich Text Examples"],
        lessonContents: [
          `<h1>Introduction to Spring Framework</h1>
          <p>Spring Framework is a comprehensive framework for enterprise Java. It provides infrastructure support for developing Java applications.</p>
          <pre><code>// Example Spring component
@Component
public class MyService {
    public String getMessage() {
        return "Hello, Spring!";
    }
}</code></pre>
          <p>Spring handles the instantiation and lifecycle of objects through dependency injection and inversion of control.</p>`,
          
          `<h1>Setting Up Development Environment</h1>
          <p>To develop Spring Boot applications, you'll need:</p>
          <ul>
            <li>JDK 8 or higher</li>
            <li>Maven or Gradle build tool</li>
            <li>An IDE (IntelliJ IDEA, Eclipse, VS Code)</li>
          </ul>
          <p>Spring Boot provides starter dependencies that simplify your build configuration.</p>`,
          
          `<h1>Your First Spring Boot Application</h1>
          <p>Creating a Spring Boot application is simple:</p>
          <pre><code>@SpringBootApplication
public class MyApplication {
    public static void main(String[] args) {
        SpringApplication.run(MyApplication.class, args);
    }
}</code></pre>
          <p>This annotation combines @Configuration, @EnableAutoConfiguration, and @ComponentScan.</p>`,
          
          // Combined rich text examples
          `${richTextExamples.heading}
           ${richTextExamples.lists}
           ${richTextExamples.code}
           ${richTextExamples.tables}
           ${richTextExamples.media}`
        ],
        isLocked: false // First module is free
      },
      {
        title: "Spring Boot Core Concepts",
        lessons: ["Dependency Injection", "Auto-Configuration", "Spring Boot Starters"],
        lessonContents: [
          `<h1>Dependency Injection</h1>
          <p>Dependency Injection is a core concept in Spring that allows objects to be injected into a class rather than created within the class.</p>
          <pre><code>@Service
public class UserService {
    private final UserRepository userRepository;
    
    @Autowired
    public UserService(UserRepository userRepository) {
        this.userRepository = userRepository;
    }
}</code></pre>`,
          
          `<h1>Auto-Configuration</h1>
          <p>Spring Boot auto-configuration attempts to automatically configure your Spring application based on the jar dependencies that you have added.</p>`,
          
          `<h1>Spring Boot Starters</h1>
          <p>Starters are a set of convenient dependency descriptors that you can include in your application.</p>`
        ],
        isLocked: true // Premium module
      },
      {
        title: "Building RESTful APIs",
        lessons: ["REST Principles", "Creating Controllers", "Request Mapping", "Response Handling"],
        lessonContents: [
          `<h1>REST Principles</h1>
          <p>REST (Representational State Transfer) is an architectural style for designing networked applications.</p>`,
          
          `<h1>Creating Controllers</h1>
          <p>Controllers handle HTTP requests in Spring Boot.</p>
          <pre><code>@RestController
@RequestMapping("/api/users")
public class UserController {
    // Controller methods
}</code></pre>`,
          
          `<h1>Request Mapping</h1>
          <p>Request mapping annotations route HTTP requests to controller methods.</p>`,
          
          `<h1>Response Handling</h1>
          <p>Spring provides various ways to handle responses.</p>`
        ],
        isLocked: true
      },
      {
        title: "Working with Databases",
        lessons: ["Spring Data JPA", "Database Configuration", "Repository Pattern", "CRUD Operations"],
        lessonContents: [
          `<h1>Spring Data JPA</h1>
          <p>Spring Data JPA simplifies data access.</p>`,
          
          `<h1>Database Configuration</h1>
          <p>Configure your database connection.</p>`,
          
          `<h1>Repository Pattern</h1>
          <p>Create repositories to access data.</p>`,
          
          `<h1>CRUD Operations</h1>
          <p>Perform Create, Read, Update, and Delete operations.</p>`
        ],
        isLocked: true
      }
    ]
  },
  // Other topics would be defined here
];

const TopicDetail = () => {
  const { id } = useParams<{ id: string }>();
  const topicId = parseInt(id || '1');
  
  // Find the topic by ID (in a real application, this would be fetched from an API)
  const topic = topicsData.find(t => t.id === topicId) || topicsData[0];

  // State for tracking which lesson is currently active
  const [activeModule, setActiveModule] = useState(0);
  const [activeLesson, setActiveLesson] = useState(0);
  
  // Mock user state - in a real app, this would come from authentication
  const [isAdmin, setIsAdmin] = useState(false);
  const [isEnrolled, setIsEnrolled] = useState(false);

  const handleSelectLesson = (moduleIndex: number, lessonIndex: number) => {
    // If lesson is locked and user is not admin or enrolled, do nothing
    if (topic.modules[moduleIndex].isLocked && !isAdmin && !isEnrolled) {
      return;
    }
    
    setActiveModule(moduleIndex);
    setActiveLesson(lessonIndex);
  };

  const handleEnroll = () => {
    // In a real app, this would call an API to enroll the user
    apiService.enrollUserInCourse(topicId)
      .then(() => setIsEnrolled(true))
      .catch(error => console.error("Enrollment failed:", error));
  };

  const handleToggleAdmin = () => {
    setIsAdmin(!isAdmin);
  };

  const handleEditContent = () => {
    // This would open a rich text editor in a real application
    alert("Edit functionality would open a rich text editor");
  };

  // Get the current lesson content
  const currentContent = 
    topic.modules[activeModule]?.lessonContents?.[activeLesson] || 
    "<p>No content available for this lesson.</p>";

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-6">
        <div className="rounded-lg overflow-hidden mb-6">
          <img 
            src={topic.image} 
            alt={topic.title}
            className="w-full h-64 sm:h-80 object-cover"
          />
        </div>
        
        <h1 className="text-3xl font-bold mb-4">{topic.title}</h1>
        
        <div className="flex flex-wrap gap-4 mb-6">
          <div className="flex items-center gap-1 text-muted-foreground">
            <Users className="h-4 w-4" />
            <span>{topic.students} students</span>
          </div>
          <div className="flex items-center gap-1 text-muted-foreground">
            <Clock className="h-4 w-4" />
            <span>{topic.duration}</span>
          </div>
          <div className="flex items-center gap-1 text-muted-foreground">
            <Calendar className="h-4 w-4" />
            <span>Last updated: {topic.lastUpdated}</span>
          </div>
        </div>

        {/* Admin toggle (would be role-based in a real app) */}
        <div className="mb-4">
          <Button variant="outline" onClick={handleToggleAdmin}>
            {isAdmin ? "Switch to User View" : "Switch to Admin View"}
          </Button>
        </div>
      </div>

      <Tabs defaultValue="content" className="space-y-4">
        <TabsList>
          <TabsTrigger value="content">Course Content</TabsTrigger>
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="resources">Resources</TabsTrigger>
        </TabsList>
        
        <TabsContent value="content" className="space-y-4">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-3 border rounded-lg overflow-hidden h-[calc(100vh-400px)]">
              <SidebarProvider defaultOpen={true}>
                <ModuleSidebar 
                  modules={topic.modules}
                  activeModuleIndex={activeModule}
                  activeLessonIndex={activeLesson}
                  onSelectLesson={handleSelectLesson}
                  isAdmin={isAdmin}
                />
              </SidebarProvider>
            </div>
            
            <div className="lg:col-span-9 border rounded-lg h-[calc(100vh-400px)] overflow-auto">
              <ContentViewer 
                content={currentContent}
                isLocked={topic.modules[activeModule]?.isLocked && !isEnrolled}
                isAdmin={isAdmin}
                onEditContent={handleEditContent}
              />
            </div>
          </div>
        </TabsContent>
        
        <TabsContent value="overview" className="prose max-w-none">
          <div dangerouslySetInnerHTML={{ __html: 
            topic.longDescription
              .replace(/^# (.*$)/gm, '<h1 class="text-2xl font-bold mt-6 mb-4">$1</h1>')
              .replace(/^## (.*$)/gm, '<h2 class="text-xl font-bold mt-5 mb-3">$1</h2>')
              .replace(/^- (.*$)/gm, '<li class="ml-6">$1</li>')
              .replace(/^\n+/gm, '</ul><ul>')
          }} />
        </TabsContent>
        
        <TabsContent value="resources">
          <div className="space-y-4">
            <p>Additional learning materials and resources for this topic:</p>
            <ul className="space-y-2">
              <li className="flex items-center gap-2">
                <span className="h-1.5 w-1.5 bg-blue-500 rounded-full"></span>
                <span>Spring Boot Documentation</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="h-1.5 w-1.5 bg-blue-500 rounded-full"></span>
                <span>Sample Code Repository (GitHub)</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="h-1.5 w-1.5 bg-blue-500 rounded-full"></span>
                <span>Exercise Worksheets (PDF)</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="h-1.5 w-1.5 bg-blue-500 rounded-full"></span>
                <span>Related Articles and Research Papers</span>
              </li>
            </ul>
          </div>
        </TabsContent>
      </Tabs>
      
      {!isEnrolled && (
        <div className="mt-8 p-6 border rounded-lg bg-muted/50">
          <h2 className="text-xl font-bold mb-4">Enroll in this Course</h2>
          <p className="text-muted-foreground mb-6">
            Gain access to all modules, lessons, and resources.
          </p>
          <Button size="lg" onClick={handleEnroll}>
            Enroll Now (Free)
          </Button>
        </div>
      )}
    </div>
  );
};

export default TopicDetail;
