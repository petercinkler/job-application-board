# Job Application Board - Architecture Overview

## 🏗️ System Architecture

```
┌─────────────────────────────────────────────────────────────────┐
│                        JOB APPLICATION BOARD                      │
└─────────────────────────────────────────────────────────────────┘
                              │
                    ┌─────────┴─────────┐
                    │                   │
         ┌─────────▼──────────┐ ┌──────▼──────┐
         │   Frontend         │ │   Backend    │
         │   (React + TS)     │ │ (Spring Boot)│
         │    Port: 3000      │ │   Port: 8080 │
         └─────────┬──────────┘ └──────┬──────┘
                   │                   │
                   │                   │
         ┌────────▼────────┐ ┌────────▼────────┐
         │   Material-UI   │ │   Spring Data    │
         │   Components    │ │      JPA         │
         └────────┬────────┘ └────────┬────────┘
                  │                   │
                  │                   │
         ┌────────▼────────┐ ┌────────▼────────┐
         │   React Router  │ │   REST API       │
         │    (v6)         │ │   Endpoints      │
         └────────┬────────┘ └────────┬────────┘
                  │                   │
         ┌────────▼────────┐ ┌────────▼────────┐
         │   Redux Toolkit │ │   PostgreSQL     │
         │     Store       │ │      DB          │
         └─────────────────┘ └─────────────────┘
```

---

## 📦 Docker Architecture

```
┌─────────────────────────────────────────────────────────────────┐
│                     Docker Compose Stack                         │
└─────────────────────────────────────────────────────────────────┘

┌──────────────────────┐    ┌──────────────────────┐    ┌─────────────┐
│   Frontend Container │    │ Backend Container    │    │ Postgres DB │
│   Port: 3000         │    │   Port: 8080         │    │  Port: 5432 │
│                      │    │                      │    │             │
│  - React App         │    │  - Spring Boot       │    │             │
│  - Nginx Reverse     │    │  - REST API          │    │             │
│    Proxy             │    │  - JWT Auth          │    │             │
└──────────────────────┘    └──────────┬───────────┘    └─────────────┘
                                       │
                                       │ JDBC Connection
                                       │
                              ┌────────▼────────┐
                              │   PostgreSQL    │
                              │  jobapp_db      │
                              │  jobapp_user    │
                              │  jobapp_password│
                              └─────────────────┘
```

---

## 🗄️ Database Schema

```
┌─────────────┐       ┌─────────────┐       ┌─────────────┐
│    User     │       │   Company   │       │    Job      │
├─────────────┤       ├─────────────┤       ├─────────────┤
│ id (PK)    │       │ id (PK)    │       │ id (PK)    │
│ email      │       │ name        │       │ title       │
│ username   │       │ website     │       │ location    │
│ password   │       │ industry    │       │ salary_min  │
│ first_name │       │ size        │       │ salary_max  │
│ last_name  │       │ location    │       │ created_at  │
│ created_at │       │ created_at  │       │ updated_at  │
└─────────────┘       └─────────────┘       └─────────────┘
      │                     │                      │
      │                     │                      │
      └────────────────────┼──────────────────────┘
                           │
              ┌────────────▼─────────────┐
              │   Application            │
              ├──────────────────────────┤
              │ id (PK)                │
              │ user_id (FK → User)    │
              │ company_id (FK → Company)│
              │ job_id (FK → Job)      │
              │ status                  │
              │ application_url         │
              │ resume_url              │
              │ cover_letter            │
              │ applied_at              │
              │ notes                   │
              │ created_at              │
              │ updated_at              │
              └──────────────────────────┘
                           │
              ┌────────────▼─────────────┐
              │   Interview               │
              ├──────────────────────────┤
              │ id (PK)                  │
              │ application_id (FK)      │
              │ interview_type           │
              │ interviewer_name         │
              │ interviewer_email        │
              │ scheduled_datetime       │
              │ duration_minutes         │
              │ location                 │
              │ status                   │
              │ feedback_notes           │
              │ rating                   │
              │ created_at               │
              │ updated_at               │
              └──────────────────────────┘
                           │
              ┌────────────▼─────────────┐
              │    Document               │
              ├──────────────────────────┤
              │ id (PK)                  │
              │ application_id (FK)      │
              │ document_type            │
              │ file_url                 │
              │ file_name                │
              │ file_size                │
              │ uploaded_at              │
              └──────────────────────────┘
```

---

## 🔐 Security Architecture

```
┌─────────────────────────────────────────────────────────────────┐
│                    Security Flow                                 │
└─────────────────────────────────────────────────────────────────┘

User → Login → POST /api/auth/login
         │
         ├─ Email & Password
         │
         ▼
┌─────────────────┐
│ Authentication  │
│   Manager       │
└────────┬────────┘
         │
         ├─ Validate Credentials
         │
         ▼
┌─────────────────┐
│   BCrypt        │
│   Verify        │
└────────┬────────┘
         │
         ├─ Valid?
         │
         ├─── YES ──► Generate JWT ──► Return Token
         │
         └─── NO ──► Return Error
         │
         ▼
┌───────────────────────┐
│  JWT Token Storage    │
│  (localStorage)      │
└───────────────────────┘
         │
         ▼
┌───────────────────────┐
│  Every Request        │
│  Includes:            │
│  Authorization:       │
│  Bearer <token>       │
└───────────────────────┘
         │
         ▼
┌───────────────────────┐
│   JwtAuthFilter       │
│   Validates Token     │
└────────┬─────────────┘
         │
         ├─ Valid?
         │
         ├─── YES ──► Set Authentication ──► Process Request
         │
         └─── NO ──► Return 401 Unauthorized
```

---

## 🌐 API Architecture

```
┌─────────────────────────────────────────────────────────────────┐
│                      API Endpoints                               │
└─────────────────────────────────────────────────────────────────┘

Authentication Layer
├── POST /api/auth/register     ──► Create User
└── POST /api/auth/login        ──► Get JWT Token

Application Layer (Protected)
├── GET    /api/applications            ──► List All
├── GET    /api/applications/{id}       ──► Get One
├── POST   /api/applications            ──► Create
├── PUT    /api/applications/{id}       ──► Update
└── DELETE /api/applications/{id}       ──► Delete

Company Layer (Protected)
├── GET    /api/companies            ──► List All
├── POST   /api/companies            ──► Create
├── PUT    /api/companies/{id}       ──► Update
└── DELETE /api/companies/{id}       ──► Delete

Interview Layer (Protected)
├── GET    /api/interviews            ──► List All
├── POST   /api/interviews            ──► Create
├── PUT    /api/interviews/{id}       ──► Update
└── DELETE /api/interviews/{id}       ──► Delete
```

---

## 🔄 Data Flow

### User Registration Flow

```
1. User fills registration form
   │
2. Frontend sends POST to /api/auth/register
   │
3. Backend validates input
   │
4. Backend checks for existing email/username
   │
5. Backend hashes password with BCrypt
   │
6. Backend saves User entity
   │
7. Backend generates JWT token
   │
8. Frontend stores token in localStorage
   │
9. Frontend redirects to dashboard
```

### Application Creation Flow

```
1. User fills application form
   │
2. Frontend sends POST to /api/applications
   │
   └─ Headers: Authorization: Bearer <token>
   │
3. JwtAuthFilter validates token
   │
4. Backend extracts user from token
   │
5. Backend validates request data
   │
6. Backend creates Application entity with user relationship
   │
7. Backend saves to database
   │
8. Backend returns created application
   │
9. Frontend updates UI
```

---

## 📊 Component Architecture

### Frontend Component Tree

```
App
├── BrowserRouter
│   ├── Route: /login → LoginPage
│   ├── Route: / → DashboardPage
│   ├── Route: /applications → ApplicationsPage
│   ├── Route: /interviews → InterviewsPage
│   └── Route: /companies → CompaniesPage
│
└── DashboardPage
    ├── AppBar (Navigation)
    ├── StatsGrid
    │   ├── StatCard (Total Applications)
    │   ├── StatCard (In Interview)
    │   ├── StatCard (Offers)
    │   └── StatCard (Rejected)
    └── RecentApplicationsList
```

### Backend Package Structure

```
com.jobboard
├── JobApplicationBoardApplication (Main Class)
│
├── config
│   ├── SecurityConfig (Spring Security)
│   ├── CorsConfig (CORS settings)
│   └── JwtUtils (JWT token generation)
│
├── controller
│   ├── AuthController (Authentication API)
│   └── ApplicationController (Applications API)
│
├── entity
│   ├── User
│   ├── Company
│   ├── Job
│   ├── Application
│   ├── Interview
│   └── Document
│
├── repository
│   ├── UserRepository
│   ├── CompanyRepository
│   ├── JobRepository
│   ├── ApplicationRepository
│   ├── InterviewRepository
│   └── DocumentRepository
│
├── service
│   ├── UserService
│   └── ApplicationService
│
├── security
│   ├── JwtTokenUtil
│   ├── FilterSecurityConfig
│   └── AuthResponse
│
└── dto
    ├── AuthRequestDto
    ├── AuthResponseDto
    └── ApplicationDto
```

---

## 🎯 Technology Choices

| Layer | Technology | Reason |
|-------|-----------|--------|
| Frontend Framework | React 18 | Modern, component-based, large ecosystem |
| Language | TypeScript | Type safety, better tooling |
| UI Components | Material-UI | Professional, consistent design |
| Routing | React Router v6 | Standard React routing |
| State Management | Redux Toolkit | Predictable state, RTK Query for API |
| Backend Framework | Spring Boot 3 | Enterprise-grade, powerful features |
| Security | Spring Security | Industry-standard security |
| Authentication | JWT | Stateless, scalable |
| Database | PostgreSQL | Robust, open-source, ACID compliant |
| ORM | Spring Data JPA | Productive, type-safe |
| Build Tool | Maven | Standard, reliable |
| Containerization | Docker | Consistent environments |
| Orchestration | Docker Compose | Easy multi-container setup |

---

## 📈 Performance Considerations

1. **Database**
   - Indexes on foreign keys
   - Indexes on frequently queried columns
   - Connection pooling (via Spring Boot)

2. **Backend**
   - Stateless JWT authentication
   - Efficient JPA queries
   - Lazy loading for relationships

3. **Frontend**
   - Code splitting with React Router
   - Lazy loading of components
   - Optimistic UI updates

---

## 🔒 Security Best Practices Implemented

1. ✅ Password hashing with BCrypt
2. ✅ JWT token-based authentication
3. ✅ Stateless sessions
4. ✅ CORS configuration
5. ✅ Input validation
6. ✅ SQL injection prevention (JPA)
7. ✅ CSRF protection disabled (JWT-based)

---

This architecture provides a solid foundation that is:
- **Scalable**: Can handle more users and data
- **Maintainable**: Clean code structure
- **Secure**: Industry-standard security practices
- **Extensible**: Easy to add new features
