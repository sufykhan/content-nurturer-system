export interface LLDProblem {
  id: string;
  title: string;
  description: string;
  difficulty: "Easy" | "Medium" | "Hard";
  category: string;
  patterns: string[];
  solidPrinciples: string[];
  classCount: number;
  requirements: string[];
}

export const lldProblems: LLDProblem[] = [
  {
    id: "parking-lot",
    title: "Parking Lot System",
    description:
      "Design a parking lot system that can handle different types of vehicles, multiple floors, and payment processing.",
    difficulty: "Medium",
    category: "Real-world Systems",
    patterns: ["Factory", "Strategy", "Singleton", "Observer"],
    solidPrinciples: ["Single Responsibility", "Open/Closed", "Liskov Substitution"],
    classCount: 12,
    requirements: [
      "Support multiple vehicle types (car, bike, truck)",
      "Multiple floors with different parking spots",
      "Entry and exit gates",
      "Parking fee calculation based on duration",
      "Find nearest available spot",
      "Display available spots count",
    ],
  },
  {
    id: "elevator-system",
    title: "Elevator Control System",
    description:
      "Design an elevator system for a multi-story building that efficiently handles user requests.",
    difficulty: "Hard",
    category: "Control Systems",
    patterns: ["State", "Strategy", "Command", "Observer"],
    solidPrinciples: ["Single Responsibility", "Dependency Inversion"],
    classCount: 10,
    requirements: [
      "Multiple elevators in a building",
      "Handle user requests from floors and inside elevator",
      "Optimize elevator movement (nearest car, load balancing)",
      "Emergency handling",
      "Direction indicators",
      "Weight limit enforcement",
    ],
  },
  {
    id: "library-management",
    title: "Library Management System",
    description:
      "Design a library management system for tracking books, members, and lending operations.",
    difficulty: "Easy",
    category: "Management Systems",
    patterns: ["Factory", "Observer", "Strategy"],
    solidPrinciples: ["Single Responsibility", "Interface Segregation"],
    classCount: 8,
    requirements: [
      "Add/remove/search books",
      "Register members",
      "Issue and return books",
      "Track due dates and fines",
      "Reservation system",
      "Multiple copies of same book",
    ],
  },
  {
    id: "chess-game",
    title: "Chess Game",
    description:
      "Design a chess game with all rules, move validation, and game state management.",
    difficulty: "Hard",
    category: "Games",
    patterns: ["Command", "Factory", "State", "Strategy"],
    solidPrinciples: ["Open/Closed", "Liskov Substitution"],
    classCount: 15,
    requirements: [
      "All chess pieces with valid moves",
      "Move validation",
      "Check and checkmate detection",
      "Castling and en passant",
      "Game history",
      "Player turns",
      "Undo/Redo functionality",
    ],
  },
  {
    id: "atm-system",
    title: "ATM System",
    description:
      "Design an ATM system that handles various banking operations securely.",
    difficulty: "Medium",
    category: "Banking Systems",
    patterns: ["State", "Factory", "Chain of Responsibility"],
    solidPrinciples: ["Single Responsibility", "Open/Closed"],
    classCount: 10,
    requirements: [
      "Authentication (PIN verification)",
      "Check balance",
      "Withdraw cash",
      "Deposit cash",
      "Transfer money",
      "Handle insufficient funds",
      "Dispense correct denominations",
      "Transaction history",
    ],
  },
  {
    id: "hotel-booking",
    title: "Hotel Booking System",
    description:
      "Design a hotel management system for room booking, check-in/check-out, and billing.",
    difficulty: "Medium",
    category: "Booking Systems",
    patterns: ["Factory", "Strategy", "Observer", "State"],
    solidPrinciples: ["Single Responsibility", "Dependency Inversion"],
    classCount: 12,
    requirements: [
      "Search available rooms",
      "Book rooms with date range",
      "Different room types and pricing",
      "Guest management",
      "Check-in and check-out",
      "Payment processing",
      "Room service requests",
      "Housekeeping status",
    ],
  },
  {
    id: "movie-ticket",
    title: "Movie Ticket Booking System",
    description:
      "Design an online movie ticket booking system with seat selection and payment.",
    difficulty: "Medium",
    category: "Booking Systems",
    patterns: ["Factory", "Observer", "Strategy", "Singleton"],
    solidPrinciples: ["Single Responsibility", "Open/Closed"],
    classCount: 14,
    requirements: [
      "Browse movies and showtimes",
      "Select theater and screen",
      "Seat selection with real-time availability",
      "Booking with time limit",
      "Payment processing",
      "Ticket generation",
      "Cancellation and refunds",
      "Different seat types and pricing",
    ],
  },
  {
    id: "tic-tac-toe",
    title: "Tic-Tac-Toe Game",
    description:
      "Design a simple yet extensible Tic-Tac-Toe game with win detection.",
    difficulty: "Easy",
    category: "Games",
    patterns: ["Strategy", "Factory"],
    solidPrinciples: ["Single Responsibility", "Open/Closed"],
    classCount: 6,
    requirements: [
      "2 player game",
      "Valid move checking",
      "Win/draw detection",
      "Game state management",
      "Reset game",
      "Extensible to N×N board",
    ],
  },
];

export const designPatterns = {
  creational: [
    {
      id: "singleton",
      name: "Singleton",
      description: "Ensure a class has only one instance and provide global access",
      useCase: "Database connection, Logger, Configuration manager",
      example: "DatabaseConnection.getInstance()",
    },
    {
      id: "factory",
      name: "Factory Method",
      description: "Create objects without specifying exact class",
      useCase: "Creating different types of vehicles, users, or products",
      example: "VehicleFactory.createVehicle(type)",
    },
    {
      id: "abstract-factory",
      name: "Abstract Factory",
      description: "Create families of related objects",
      useCase: "UI components for different platforms (Windows, Mac)",
      example: "GUIFactory.createButton(), GUIFactory.createWindow()",
    },
    {
      id: "builder",
      name: "Builder",
      description: "Construct complex objects step by step",
      useCase: "Building complex objects with many optional parameters",
      example: "new CarBuilder().setEngine().setWheels().build()",
    },
  ],
  structural: [
    {
      id: "adapter",
      name: "Adapter",
      description: "Make incompatible interfaces work together",
      useCase: "Integrating third-party libraries with different interfaces",
      example: "PaymentAdapter wraps different payment gateways",
    },
    {
      id: "decorator",
      name: "Decorator",
      description: "Add new functionality to objects dynamically",
      useCase: "Adding features to coffee (milk, sugar), text formatting",
      example: "new MilkDecorator(new BasicCoffee())",
    },
    {
      id: "facade",
      name: "Facade",
      description: "Provide simplified interface to complex subsystem",
      useCase: "Home theater system, complex library APIs",
      example: "HomeTheaterFacade.watchMovie()",
    },
    {
      id: "proxy",
      name: "Proxy",
      description: "Provide surrogate or placeholder for another object",
      useCase: "Lazy loading, access control, caching",
      example: "ImageProxy loads heavy images on demand",
    },
  ],
  behavioral: [
    {
      id: "strategy",
      name: "Strategy",
      description: "Define family of algorithms, make them interchangeable",
      useCase: "Different sorting algorithms, payment methods",
      example: "PaymentStrategy: CreditCard, PayPal, Bitcoin",
    },
    {
      id: "observer",
      name: "Observer",
      description: "Notify multiple objects about state changes",
      useCase: "Event handling, pub-sub systems, notifications",
      example: "Subject notifies all observers when state changes",
    },
    {
      id: "command",
      name: "Command",
      description: "Encapsulate request as an object",
      useCase: "Undo/Redo, transaction logging, macro recording",
      example: "Command objects for text editor operations",
    },
    {
      id: "state",
      name: "State",
      description: "Change object behavior when internal state changes",
      useCase: "Vending machine states, order processing",
      example: "VendingMachine: IdleState, HasMoneyState, DispensingState",
    },
  ],
};

export const solidPrinciples = [
  {
    id: "srp",
    name: "Single Responsibility Principle",
    description: "A class should have only one reason to change",
    example: "Separate User class from UserRepository and UserValidator",
    violation: "A User class that handles database operations, validation, and business logic",
    correct: "User (model), UserRepository (database), UserValidator (validation)",
  },
  {
    id: "ocp",
    name: "Open/Closed Principle",
    description: "Open for extension, closed for modification",
    example: "Use interfaces/abstract classes to add new features without modifying existing code",
    violation: "Adding if-else for each new payment method",
    correct: "Create PaymentStrategy interface, implement for each method",
  },
  {
    id: "lsp",
    name: "Liskov Substitution Principle",
    description: "Derived classes must be substitutable for base classes",
    example: "Square should not inherit from Rectangle if it violates behavior",
    violation: "Bird class with fly() method, Penguin extends Bird but can't fly",
    correct: "Separate FlyingBird and NonFlyingBird interfaces",
  },
  {
    id: "isp",
    name: "Interface Segregation Principle",
    description: "No client should depend on methods it doesn't use",
    example: "Split large interfaces into smaller, specific ones",
    violation: "Worker interface with work() and eat() methods for robots",
    correct: "Workable and Eatable interfaces, robot implements only Workable",
  },
  {
    id: "dip",
    name: "Dependency Inversion Principle",
    description: "Depend on abstractions, not concretions",
    example: "Use interfaces for dependencies, inject them via constructor",
    violation: "UserService creates new MySQLDatabase() directly",
    correct: "UserService depends on Database interface, concrete implementation injected",
  },
];
