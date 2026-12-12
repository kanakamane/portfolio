export interface BlogSection {
  heading: string;
  paragraphs: string[];
  code?: {
    language: string;
    filename?: string;
    snippet: string;
  };
}

export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  readTime: string;
  tags: string[];
  sections: BlogSection[];
}

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: "spring-ai-gemini-chrome-extensions",
    title:
      "Building AI Chrome Extensions with Spring Boot, Spring AI, and Gemini API",
    excerpt:
      "Architectural lessons from building MailMind AI and Note Pilot: keeping API keys safe on a Spring Boot backend while delivering responsive React extension UIs.",
    date: "2026-11-18",
    readTime: "5 min read",
    tags: ["Spring Boot", "Spring AI", "Gemini API", "React.js"],
    sections: [
      {
        heading: "Why Keep Gemini API Calls on the Backend?",
        paragraphs: [
          "When building Chrome extensions like MailMind AI and Note Pilot, the first architectural decision is where LLM requests live. Calling the Gemini API directly from a content script or popup exposes your API key inside bundled client JavaScript.",
          "By routing extension requests through a Spring Boot REST API powered by Spring AI, credentials stay securely on the server, prompts can be structured consistently, and responses arrive as clean JSON DTOs.",
        ],
      },
      {
        heading: "Designing the Spring Boot Controller & Prompt Contract",
        paragraphs: [
          "A focused REST endpoint accepts the selected email thread or web page text along with an intent (such as tone or summary length), builds a deterministic prompt, and returns a minimal response payload.",
        ],
        code: {
          language: "java",
          filename: "AiAssistantController.java",
          snippet: `@RestController
@RequestMapping("/api/ai")
@CrossOrigin(origins = "*")
public class AiAssistantController {

    private final ChatClient chatClient;

    public AiAssistantController(ChatClient.Builder builder) {
        this.chatClient = builder.build();
    }

    @PostMapping("/generate")
    public ResponseEntity<AiResponse> generate(@RequestBody AiRequest request) {
        String prompt = String.format(
            "Task: %s. Tone: %s. Content:\\n%s",
            request.task(), request.tone(), request.content()
        );

        String output = chatClient.prompt()
            .user(prompt)
            .call()
            .content();

        return ResponseEntity.ok(new AiResponse(output));
    }
}`,
        },
      },
      {
        heading: "Connecting the React Extension UI with Axios & Local Persistence",
        paragraphs: [
          "On the Chrome extension side, React handles state cleanly while Chrome Extension APIs extract active tab content or DOM context. Axios handles the POST call to Spring Boot with loading and error states.",
          "For Note Pilot, storing generated summaries in local storage gives users instant offline access to previous notes without needing a heavy authentication flow upfront.",
        ],
      },
    ],
  },
  {
    slug: "mvc-dao-java-servlets-to-spring-boot",
    title:
      "Applying MVC & DAO Patterns: From Java Servlets & JDBC to Spring Boot",
    excerpt:
      "How separating controllers, business logic, and SQL data access makes database-driven MySQL apps easier to debug, scale, and evolve.",
    date: "2026-10-24",
    readTime: "6 min read",
    tags: ["Java", "MVC & DAO", "JDBC", "MySQL"],
    sections: [
      {
        heading: "Why Architecture Matters in Database-Driven Apps",
        paragraphs: [
          "In a multi-module application—like a food ordering platform with restaurants, menus, user authentication, carts, and orders—mixing SQL queries directly inside presentation logic quickly becomes unmaintainable.",
          "Using the Model-View-Controller (MVC) pattern alongside Data Access Objects (DAOs) creates clear boundaries: Servlets or Controllers handle HTTP requests and HttpSession state, Models represent domain entities, and DAOs encapsulate JDBC queries against MySQL.",
        ],
      },
      {
        heading: "Parameterized JDBC Queries & Safe Session Workflows",
        paragraphs: [
          "Inside DAO implementations, PreparedStatement prevents SQL injection while keeping CRUD methods clean and testable. Meanwhile, HttpSession keeps cart state consistent across menu browsing and checkout before persisting final orders.",
        ],
        code: {
          language: "java",
          filename: "OrderDaoImpl.java",
          snippet: `public int createOrder(Order order, Connection conn) throws SQLException {
    String sql = "INSERT INTO orders (user_id, restaurant_id, total_amount, status) VALUES (?, ?, ?, ?)";
    try (PreparedStatement ps = conn.prepareStatement(sql, Statement.RETURN_GENERATED_KEYS)) {
        ps.setInt(1, order.getUserId());
        ps.setInt(2, order.getRestaurantId());
        ps.setBigDecimal(3, order.getTotalAmount());
        ps.setString(4, "CONFIRMED");
        ps.executeUpdate();

        try (ResultSet keys = ps.getGeneratedKeys()) {
            if (keys.next()) {
                return keys.getInt(1);
            }
        }
    }
    throw new SQLException("Failed to retrieve generated order ID.");
}`,
        },
      },
      {
        heading: "Transitioning Smoothly to Spring Boot",
        paragraphs: [
          "Once you understand how Servlets, JDBC connections, and DAO classes work under the hood, Spring Boot feels intuitive rather than magical. DispatcherServlet replaces manual web.xml routing, and Spring Data JPA or JdbcTemplate removes repetitive boilerplate while preserving the exact same clean separation of layers.",
        ],
      },
    ],
  },
  {
    slug: "react-axios-spring-boot-postman-workflow",
    title:
      "Full-Stack API Integration: Connecting React & Axios to Spring Boot and Testing with Postman",
    excerpt:
      "A practical debugging and integration checklist for Java full-stack developers bridging React frontends with Spring Boot REST services.",
    date: "2026-09-30",
    readTime: "4 min read",
    tags: ["React.js", "Axios", "REST APIs", "Postman"],
    sections: [
      {
        heading: "Verify the Backend Contract in Postman First",
        paragraphs: [
          "One of the fastest ways to isolate full-stack bugs is to never debug the frontend and backend simultaneously from scratch. Before wiring up a React component, save a Postman collection for every CRUD endpoint—covering valid payloads, 400 validation errors, and 404 edge cases.",
          "Checking response status codes, JSON key casing, and headers in Postman eliminates guesswork when Axios throws an unexpected error in the browser.",
        ],
      },
      {
        heading: "Centralizing Axios Configuration",
        paragraphs: [
          "Instead of repeating base URLs and headers in every component, create a shared Axios instance. This keeps API integration predictable and makes error handling uniform across the React app.",
        ],
        code: {
          language: "typescript",
          filename: "apiClient.ts",
          snippet: `import axios from "axios";

export const apiClient = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8080/api",
  headers: {
    "Content-Type": "application/json",
  },
  timeout: 10000,
});`,
        },
      },
      {
        heading: "Handling CORS Cleanly During Development",
        paragraphs: [
          "When React runs on one local port and Spring Boot runs on 8080, browsers enforce CORS preflight checks. Configuring allowed origins, HTTP methods, and headers explicitly in Spring Boot keeps local development smooth without disabling browser security.",
        ],
      },
    ],
  },
];
