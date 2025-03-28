import React, { useState } from 'react';
import { useParams } from 'react-router-dom';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { apiService } from '@/lib/api';
import TopicHeader from './TopicHeader';
import TopicContent from './TopicContent';
import TopicOverview from './TopicOverview';
import TopicResources from './TopicResources';
import EnrollmentCTA from './EnrollmentCTA';

export const richTextExamples = {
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

export const topicsData = [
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
          
          `${richTextExamples.heading}
           ${richTextExamples.lists}
           ${richTextExamples.code}
           ${richTextExamples.tables}
           ${richTextExamples.media}`
        ],
        isLocked: false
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
        isLocked: true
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
  }
];

const TopicDetail = () => {
  const { id } = useParams<{ id: string }>();
  const topicId = parseInt(id || '1');
  
  const topic = topicsData.find(t => t.id === topicId) || topicsData[0];

  const [activeModule, setActiveModule] = useState(0);
  const [activeLesson, setActiveLesson] = useState(0);
  
  const [isAdmin, setIsAdmin] = useState(false);
  const [isEnrolled, setIsEnrolled] = useState(false);

  const handleSelectLesson = (moduleIndex: number, lessonIndex: number) => {
    if (topic.modules[moduleIndex].isLocked && !isAdmin && !isEnrolled) {
      return;
    }
    
    setActiveModule(moduleIndex);
    setActiveLesson(lessonIndex);
  };

  const handleEnroll = () => {
    apiService.enrollUserInCourse(topicId)
      .then(() => setIsEnrolled(true))
      .catch(error => console.error("Enrollment failed:", error));
  };

  const handleToggleAdmin = () => {
    setIsAdmin(!isAdmin);
  };

  const handleEditContent = () => {
    alert("Edit functionality would open a rich text editor");
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <TopicHeader 
        topic={topic}
        isAdmin={isAdmin}
        activeModule={activeModule}
        activeLesson={activeLesson}
        onToggleAdmin={handleToggleAdmin}
      />

      <Tabs defaultValue="content" className="space-y-4">
        <TabsList>
          <TabsTrigger value="content">Course Content</TabsTrigger>
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="resources">Resources</TabsTrigger>
        </TabsList>
        
        <TabsContent value="content" className="space-y-4">
          <TopicContent 
            modules={topic.modules}
            activeModule={activeModule}
            activeLesson={activeLesson}
            isAdmin={isAdmin}
            isEnrolled={isEnrolled}
            onSelectLesson={handleSelectLesson}
            onEditContent={handleEditContent}
          />
        </TabsContent>
        
        <TabsContent value="overview">
          <TopicOverview longDescription={topic.longDescription} />
        </TabsContent>
        
        <TabsContent value="resources">
          <TopicResources />
        </TabsContent>
      </Tabs>
      
      {!isEnrolled && (
        <EnrollmentCTA onEnroll={handleEnroll} />
      )}
    </div>
  );
};

export default TopicDetail;
