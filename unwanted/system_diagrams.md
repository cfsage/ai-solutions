# Solu.ai System Diagrams (Comprehensive)

This document contains an exhaustive collection of 15 professional software engineering and product development diagrams for the Solu.ai web application. They are organized from **simple conceptual models** to **complex technical architectures** and **project management workflows**.

---

## 1. Feature Mind Map
A simple, high-level brainstorming view of the system's core features and structure.

```mermaid
mindmap
  root(Solu.ai)
    Public Pages
      Home
      Solutions
      Case Studies
      Testimonials
      Blog
      Gallery & Events
      Contact Us
    Backend Processing
      Form Validation
      Admin Authentication
      Session Management
    Data Storage
      Admin Table
      Inquiries Table
    AI Integration
      Chatbot Widget
      Intent Matching
      Dynamic Replies
```

---

## 2. User Journey Map (UX)
Visualizes the emotional and action-based journey of a user discovering the platform and converting into a lead.

```mermaid
journey
    title User exploring Solu.ai and requesting a demo
    section Discovery
      Land on Home Page: 5: User
      Scroll through Features: 4: User
      View Chatbot popup: 3: User
    section Engagement
      Chat with AI assistant: 4: User, Chatbot
      Click 'Book Demo' CTA: 5: User
    section Conversion
      Fill out Contact Form: 3: User
      Submit Form: 4: User
      View Success Confirmation: 5: User
```

---

## 3. Use Case Diagram
Maps the interactions between the system's actors (Users and Administrators) and the functional use cases.

```mermaid
flowchart LR
    Visitor([Website Visitor])
    Admin([Administrator])
    
    subgraph "Solu.ai Web Platform"
        UC1("View Informational Pages")
        UC2("Submit Contact/Demo Inquiry")
        UC3("Interact with AI Chatbot")
        UC4("Authenticate/Login")
        UC5("View Inquiries Dashboard")
        UC6("Logout")
    end
    
    Visitor --> UC1
    Visitor --> UC2
    Visitor --> UC3
    
    Admin --> UC4
    Admin --> UC5
    Admin --> UC6
```

---

## 4. Activity Diagram (Flowchart): User Funnel
Visualizes the control flow and decision points for a visitor exploring the site.

```mermaid
flowchart TD
    Start([User lands on Home Page]) --> Browse
    Browse{"What is the user's intent?"}
    
    Browse -->|Learn about features| Solutions[View Solutions Page]
    Browse -->|See proof| Cases[View Case Studies / Testimonials]
    Browse -->|Read news| Blog[View Blog / Gallery]
    Browse -->|Ask question| Chat[Interact with Chatbot widget]
    Browse -->|Ready to buy| Contact[Go to Contact Page]
    
    Solutions --> Contact
    Cases --> Contact
    Blog --> Contact
    Chat -->|Bot suggests demo| Contact
    
    Contact --> FillForm[Fill out Inquiry Form]
    FillForm --> Validate{"Are required fields valid?"}
    
    Validate -->|No| FixErrors[Show UI Validation Errors]
    FixErrors --> FillForm
    
    Validate -->|Yes| Submit[Submit Form to Backend]
    Submit --> DB[Save to SQLite DB]
    DB --> Success[Show Success Page]
    Success --> End([End Journey])
```

---

## 5. Data Flow Diagram (DFD) - Level 0 (Context)
Shows the system as a single process interacting with external entities.

```mermaid
flowchart TD
    User([Public User])
    System("Solu.ai Web System (Process 0)")
    Admin([System Admin])
    
    User -- "Browsing Requests, Form Data, Chat Queries" --> System
    System -- "HTML Pages, Chat Responses, Success Notifications" --> User
    
    Admin -- "Login Credentials, Dashboard Requests" --> System
    System -- "Session Cookie, Inquiry Data Table" --> Admin
```

---

## 6. Data Flow Diagram (DFD) - Level 1 (Detailed)
Breaks down the main system into specific processes and data stores.

```mermaid
flowchart TD
    User([Public User])
    Admin([System Admin])
    
    P1("1.0 Handle Chat")
    P2("2.0 Process Inquiry")
    P3("3.0 Authenticate Admin")
    P4("4.0 Generate Dashboard")
    
    D1[("D1: Inquiries DB")]
    D2[("D2: Admin Credentials DB")]
    
    User -- "Chat Message" --> P1
    P1 -- "Chat Response" --> User
    
    User -- "Contact Form Data" --> P2
    P2 -- "Inquiry Record" --> D1
    P2 -- "Success Redirect" --> User
    
    Admin -- "Username/Password" --> P3
    D2 -- "Stored Hash" --> P3
    P3 -- "Auth Token (Session)" --> Admin
    
    Admin -- "Dashboard Request (Token)" --> P4
    D1 -- "Inquiry Records" --> P4
    P4 -- "Rendered Dashboard" --> Admin
```

---

## 7. Entity-Relationship Diagram (ERD)
Illustrates the database schema and relationships between tables.

```mermaid
erDiagram
    ADMIN {
        int id PK
        string username
        string password_hash
    }
    INQUIRY {
        int id PK
        string name
        string email
        string phone
        string company
        string country
        string job_title
        text message
        datetime timestamp
    }
    ADMIN ||--o{ INQUIRY : manages
```

---

## 8. Class Diagram (Logical Application Structure)
Represents the logical object-oriented structure of the backend application and its utilities.

```mermaid
classDiagram
    class FlaskApp {
        +secret_key: string
        +get_db_connection()
        +home()
        +contact()
        +admin_login()
        +admin_dashboard()
        +api_chat()
    }
    class SQLiteDB {
        +execute(query, params)
        +commit()
        +close()
    }
    class Inquiry {
        +id: int
        +name: string
        +email: string
        +message: text
        +timestamp: datetime
    }
    class Admin {
        +id: int
        +username: string
        +password_hash: string
    }
    class ChatAPI {
        +parse_intent(message)
        +generate_response()
    }

    FlaskApp --> SQLiteDB : Uses
    SQLiteDB "1" *-- "many" Inquiry : Stores
    SQLiteDB "1" *-- "1..*" Admin : Stores
    FlaskApp --> ChatAPI : Delegates
```

---

## 9. System Architecture Diagram (Component Stack)
Provides a high-level view of the system's technical stack and component interactions.

```mermaid
graph TD
    subgraph "Client Tier"
        Browser["User Web Browser (HTML/CSS/JS)"]
    end

    subgraph "Application Tier"
        Flask["Flask Web Server (Python 3)"]
        Routes["URL Routing (/contact, /admin, etc.)"]
        API["REST API (/api/chat)"]
        Templates["Jinja2 Templates"]
    end

    subgraph "Data Tier"
        SQLite[("SQLite Database")]
    end

    Browser -- "HTTP GET/POST" --> Flask
    Browser -- "AJAX/JSON" --> API
    Flask --> Routes
    Routes --> Templates
    Routes -- "SQL Queries" --> SQLite
    API -- "Static Intent Matching" --> Flask
    Templates -- "Rendered HTML" --> Browser
```

---

## 10. Deployment Diagram (Infrastructure Topology)
Shows how the software is physically deployed on hardware or cloud infrastructure for a production environment.

```mermaid
graph TD
    subgraph "Public Internet"
        Client[Client Browsers / Devices]
    end
    
    subgraph "Production Environment (Cloud VPC)"
        LB[Load Balancer / Nginx Reverse Proxy]
        
        subgraph "Application Server Node"
            WSGI[Gunicorn WSGI Server]
            Flask[Flask Application]
        end
        
        subgraph "Persistent Storage"
            DB[(SQLite Database\nMounted EBS Volume)]
        end
    end
    
    Client -- "HTTPS (Port 443)" --> LB
    LB -- "HTTP (Port 5000)" --> WSGI
    WSGI --> Flask
    Flask -- "File I/O" --> DB
```

---

## 11. Sequence Diagram: Contact Form Submission
Details the step-by-step communication between components when a user submits an inquiry.

```mermaid
sequenceDiagram
    actor User
    participant Browser
    participant Flask Router
    participant SQLite DB
    
    User->>Browser: Fills out contact form & clicks submit
    Browser->>Flask Router: POST /contact (form data payload)
    activate Flask Router
    Flask Router->>Flask Router: Extract form fields
    Flask Router->>SQLite DB: INSERT INTO inquiries (...)
    activate SQLite DB
    SQLite DB-->>Flask Router: OK (Row inserted)
    deactivate SQLite DB
    Flask Router-->>Browser: HTTP 302 Redirect to /contact/success
    deactivate Flask Router
    Browser->>Flask Router: GET /contact/success
    activate Flask Router
    Flask Router-->>Browser: HTTP 200 (Success Page HTML)
    deactivate Flask Router
    Browser-->>User: Displays success animation
```

---

## 12. Sequence Diagram: Chatbot Interaction
Shows the asynchronous API communication for the AI chat widget.

```mermaid
sequenceDiagram
    actor User
    participant Frontend JS
    participant Flask API (/api/chat)
    
    User->>Frontend JS: Types message and hits 'Send'
    Frontend JS->>Frontend JS: Append user message to chat UI
    Frontend JS->>Frontend JS: Display typing indicator
    Frontend JS->>Flask API: POST JSON payload {message: "..."}
    activate Flask API
    Flask API->>Flask API: Parse message and match intent
    Flask API-->>Frontend JS: Return JSON {reply: "..."}
    deactivate Flask API
    Frontend JS->>Frontend JS: Remove typing indicator
    Frontend JS->>Frontend JS: Append bot reply to chat UI
```

---

## 13. State Machine Diagram: Inquiry Lifecycle
Shows the different logical states an inquiry entity goes through in the system.

```mermaid
stateDiagram-v2
    [*] --> FormDraft : User begins typing
    FormDraft --> Invalid : User submits missing data
    Invalid --> FormDraft : User corrects data
    FormDraft --> Submitted : User submits valid form
    Submitted --> Stored : Saved to SQLite
    Stored --> Viewed : Admin logs in and views Dashboard
    Viewed --> [*]
```

---

## 14. Git Branching Strategy Diagram
Visualizes the version control and DevOps branching workflow for developing this application.

```mermaid
gitGraph
    commit id: "Initial Commit"
    branch develop
    checkout develop
    commit id: "Setup Flask & SQLite"
    branch feature-frontend
    checkout feature-frontend
    commit id: "Add HTML Templates"
    commit id: "Add CSS Design System"
    checkout develop
    merge feature-frontend
    branch feature-chatbot
    checkout feature-chatbot
    commit id: "Add Chat API endpoint"
    commit id: "Add JS logic"
    checkout develop
    merge feature-chatbot
    checkout main
    merge develop tag: "v1.0-prototype"
```

