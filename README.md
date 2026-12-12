# 🍽️ DishDrop — Food Reel Sharing Platform

DishDrop is a full-stack MERN application that provides an interactive
food discovery experience through short-form video content.

The platform connects users with food partners, allowing users to
discover dishes, interact with food reels, save their favourite dishes
and explore food partner profiles. Food partners can showcase their
food offerings by uploading short videos and managing their profiles.

---

## 📌 Project Objectives

- Build a functional full-stack application using the MERN stack.
- Provide separate authentication and functionality for users and food partners.
- Create an engaging, video-based food discovery experience.
- Implement secure authentication and backend input validation.
- Integrate cloud-based media storage for food videos.
- Maintain a modular and maintainable application architecture.
- Implement automated API testing.
- Use Code0 AI-assisted development with independent verification.

---

## 🚀 Features

### User

- User registration and login.
- Browse food reels through a video-based feed.
- Like food videos.
- Save favourite food reels.
- Access saved food items.
- Explore food partner profiles.
- JWT-based authentication using HTTP-only cookies.
- Logout functionality.

### Food Partner

- Dedicated food partner registration and login.
- Upload short food videos.
- Showcase food offerings.
- View food partner profile and listings.
- Role-based access to protected functionality.
- Logout functionality.

### Backend

- RESTful API architecture.
- MongoDB database integration.
- JWT-based authentication.
- Password hashing using bcrypt.
- Role-based authorization.
- Authentication input validation.
- Environment-based configuration.
- Cloud-based media storage using ImageKit.
- Authentication error handling.
- Automated authentication API testing.

---

## 🛠️ Technology Stack

| Layer | Technologies |
|-------|-------------|
| Frontend | React.js, Vite |
| Routing | React Router |
| Styling | CSS |
| HTTP Client | Axios |
| Backend | Node.js, Express.js |
| Database | MongoDB, Mongoose |
| Authentication | JWT, bcrypt |
| Media Storage | ImageKit |
| File Upload | Multer |
| Testing | Jest, Supertest |
| Version Control | Git, GitHub |
| AI Development Tool | Code0 |

---

## 🏗️ Application Architecture

DishDrop follows a client-server architecture with separate frontend
and backend applications.

```mermaid
flowchart TD
    A[User / Food Partner] --> B[React Frontend]
    B -->|HTTP Requests| C[Express REST API]
    C -->|Protected Routes| D[Authentication Middleware]
    C -->|Public Routes| E[Controllers and Business Logic]
    D --> E
    E --> F[(MongoDB Database)]
    E --> G[ImageKit Media Storage]
    G --> H[Food Video URLs]
    H --> B
    F --> E
    E --> C
    C -->|JSON Response| B
```

### Architecture Overview

1. The React frontend provides the user interface and handles navigation.
2. The frontend communicates with the Express backend through REST APIs.
3. Authentication middleware verifies JWT tokens and user roles on
   protected routes.
4. Controllers process requests and implement application logic.
5. MongoDB stores user accounts, food partner information and food data.
6. ImageKit handles cloud-based media storage and delivery.
7. The backend returns responses that are rendered by the frontend.
8. Jest and Supertest verify authentication API behaviour independently
   of the live database.

---

## 📂 Project Structure

```text
DishDrop/
│
├── backend/
│   ├── docs/
│   │   └── screenshots/
│   │       ├── createFood.png
│   │       ├── foodFeed.png
│   │       ├── foodPartner-profile.png
│   │       ├── foodPartner-Register.png
│   │       ├── foodSaved.png
│   │       ├── userLogin.png
│   │       └── userRegister.png
│   │
│   ├── src/
│   │   ├── controllers/
│   │   ├── db/
│   │   ├── middlewares/
│   │   ├── models/
│   │   ├── routes/
│   │   └── app.js
│   │
│   ├── tests/
│   │   └── auth.test.js
│   │
│   ├── .env.example
│   ├── package.json
│   ├── package-lock.json
│   └── server.js
│
├── frontend/
│   ├── src/
│   │   ├── pages/
│   │   └── ...
│   ├── package.json
│   └── package-lock.json
│
├── docs/
│   └── code0/
│       └── activity-01-review.md
│
├── .gitignore
├── LICENSE
└── README.md
```

### Directory Overview

| Directory | Description |
|-----------|-------------|
| `backend/src/` | Backend application source code |
| `backend/src/controllers/` | API controllers and business logic |
| `backend/src/db/` | MongoDB database configuration |
| `backend/src/middlewares/` | Authentication and authorization middleware |
| `backend/src/models/` | Mongoose database models |
| `backend/src/routes/` | REST API route definitions |
| `backend/tests/` | Automated authentication tests using Jest and Supertest |
| `backend/docs/screenshots/` | Application screenshots |
| `frontend/` | React frontend application |
| `docs/code0/` | Code0 activities and independent verification documentation |

---

---

## ⚙️ Installation and Setup

### Prerequisites

Ensure the following are available before running the application:

- Node.js
- npm
- Git
- MongoDB database or MongoDB Atlas account
- ImageKit account

The application was developed and tested locally using:

- Node.js v22.19.0
- npm v10.9.3

### 1. Clone the Repository

```bash
git clone https://github.com/ishika320/DishDrop.git
cd DishDrop
```

### 2. Install Backend Dependencies

```bash
cd backend
npm install
```

### 3. Configure Environment Variables

Create a `.env` file inside the backend directory using the provided
`.env.example` file as a reference.

For Windows PowerShell:

```powershell
Copy-Item .env.example .env
```

For Linux or macOS:

```bash
cp .env.example .env
```

Configure the environment variables required for:

- MongoDB connection
- JWT authentication secret
- ImageKit public key
- ImageKit private key
- ImageKit URL endpoint

Use the exact variable names specified in `.env.example`.

Never commit real credentials or the `.env` file to version control.

### 4. Start the Backend Server

```bash
node server.js
```

The backend runs at:

```text
http://localhost:3000
```

Ensure that the MongoDB connection is established successfully before
using the application.

### 5. Install Frontend Dependencies

Open a new terminal from the project root.

```bash
cd frontend
npm install
```

### 6. Start the Frontend

```bash
npm run dev
```

The frontend normally runs at:

```text
http://localhost:5173
```

If the default port is occupied, Vite may automatically assign another
available port. Open the URL displayed in the terminal.

Both the frontend and backend servers must remain running while using
the application.

---

## 🔄 Application Workflow

### User Workflow

1. Register or log in as a user.
2. Access the food discovery feed.
3. Browse food reels uploaded by food partners.
4. Interact with available food reels.
5. Save favourite dishes.
6. Explore food partner profiles.
7. Log out.

### Food Partner Workflow

1. Register or log in as a food partner.
2. Access the food partner interface.
3. Upload a food video with the required information.
4. Store the video through ImageKit.
5. Store associated food information in MongoDB.
6. View uploaded food items through the application.

---

## 🔌 API Overview

The backend organizes its functionality into separate API modules.

| Module | Responsibility |
|--------|---------------|
| Authentication | Registration, login, logout and account verification |
| Food | Food reel creation, retrieval and interactions |
| Food Partner | Food partner profiles and associated food listings |
| Media Storage | Uploading and storing food video content |

### Authentication Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/auth/user/register` | Register a regular user |
| POST | `/api/auth/user/login` | Authenticate a regular user |
| GET | `/api/auth/user/logout` | Log out a regular user |
| POST | `/api/auth/food-partner/register` | Register a food partner |
| POST | `/api/auth/food-partner/login` | Authenticate a food partner |
| GET | `/api/auth/food-partner/logout` | Log out a food partner |
| GET | `/api/auth/me` | Retrieve the currently authenticated account |

Protected operations use authentication middleware to verify the
requester's identity and role.

### Authentication Response Handling

| HTTP Status | Description |
|-------------|-------------|
| 200 | Successful login, logout or account retrieval |
| 201 | Successful account registration |
| 400 | Invalid input, invalid credentials or existing account |
| 409 | Database duplicate-key conflict |
| 500 | Unexpected server error |

The account retrieval endpoint returns a null user when the
authentication token is missing, invalid or expired.

---

## 🔐 Security and Validation

The application includes the following authentication and security
improvements:

### Authentication

- Password hashing using bcrypt.
- JWT-based authentication with 24-hour token expiration.
- HTTP-only authentication cookies.
- Secure cookie configuration for production environments.
- SameSite cookie configuration.
- JWT signature verification using HS256.
- Role-specific authorization for users and food partners.
- Account existence verification for authenticated requests.
- Password hashes excluded from authenticated account responses.

### Input Validation

- Required field validation during authentication.
- Email format validation.
- Minimum password length of eight characters for new registrations.
- Maximum password size of 72 bytes for bcrypt compatibility.
- Food partner phone number validation.
- Duplicate account error handling.
- Authentication error responses.

### Repository Security

- Environment files are excluded from current Git tracking.
- Installed dependencies are excluded from Git tracking.
- An example environment configuration is provided for local setup.
- Sensitive configuration is managed using environment variables.

These measures improve the application's authentication security.
Additional production-level security improvements are identified in
the Known Limitations section.

---

## 🧪 Testing and Verification

The application has been manually and automatically tested in a
local development environment.

### Functional Testing

| Test Scenario | Expected Result | Status |
|---------------|----------------|--------|
| Backend startup | Express server starts successfully | Passed |
| Database connection | MongoDB connection established | Passed |
| Frontend startup | React application loads successfully | Passed |
| User login | User can access the application | Passed |
| Food reel feed | Food content is displayed | Passed |
| Application navigation | User can navigate between pages | Passed |
| Saved food items | Saved items page is accessible | Passed |
| Food partner profile | Partner information is displayed | Passed |
| Food video upload | Food partner can upload a video | Passed |
| Authentication controller syntax | No JavaScript syntax errors | Passed |
| Authentication middleware syntax | No JavaScript syntax errors | Passed |

### Automated Testing

The backend includes automated authentication API tests implemented
using Jest and Supertest.

The tests use the actual authentication routes and controllers in
an isolated Express application.

Database operations are mocked to ensure that tests do not modify
existing MongoDB records or require actual database credentials.

#### Running the Tests

From the project root:

```bash
cd backend
npm install
npm test
```

The frontend, backend server and MongoDB connection are not required
to be running for these isolated tests.

#### Automated Test Results

| Test Scenario | Status |
|---------------|--------|
| Registration with missing fields | Passed |
| Registration with invalid email | Passed |
| Registration with weak password | Passed |
| Registration with oversized password | Passed |
| Duplicate user registration | Passed |
| Login with missing credentials | Passed |
| Login for nonexistent user | Passed |
| Food partner registration with missing details | Passed |
| Food partner registration with invalid phone | Passed |
| Account retrieval without JWT token | Passed |
| Account retrieval with invalid JWT token | Passed |
| Account retrieval with expired JWT token | Passed |

#### Test Execution Summary

| Metric | Result |
|--------|--------|
| Testing Frameworks | Jest and Supertest |
| Total Test Suites | 1 |
| Total Tests | 12 |
| Passed | 12 |
| Failed | 0 |
| Pass Rate | 100% |
| Recorded Execution Time | 3.439 seconds |

#### Test Execution Output

```text
PASS tests/auth.test.js

Test Suites: 1 passed, 1 total
Tests:       12 passed, 12 total
Snapshots:   0 total
Time:        3.439 s
Ran all test suites.
```

Test file: [auth.test.js](backend/tests/auth.test.js)

### Testing Approach

Manual functional testing was performed by running the frontend and
backend locally and interacting with the application.

Backend syntax validation was performed using Node.js.

Automated API testing was performed using Jest and Supertest with
mocked database operations, covering authentication input validation,
duplicate account handling and JWT token validation.

### Additional Test Scenarios

The following scenarios require further verification:

- Successful registration and login through automated tests.
- Login with an incorrect password for an existing account.
- Access to protected routes without authentication.
- Access using an incorrect user role.
- Protected-route access using expired or invalid JWT tokens.
- Invalid file types and oversized file uploads.
- Database integration testing.
- Frontend end-to-end testing.

The current automated tests focus on authentication validation and
session handling. The 100% test pass rate represents the results of
the existing 12 tests, not complete application test coverage.

---

## 🤖 Code0 AI-Assisted Development

Code0 was used as an AI-assisted development tool to review the
application and identify opportunities for improvement.

The development approach involved:

1. Providing relevant application context to Code0.
2. Requesting a structured technical review.
3. Independently inspecting the relevant source code.
4. Evaluating the accuracy of AI-generated recommendations.
5. Accepting, correcting or rejecting recommendations based on
   the actual implementation.
6. Verifying implemented changes through testing.

### Documented Code0 Activities

| Activity | Description | Status |
|----------|-------------|--------|
| Activity 01 | Application architecture and security review | Completed |

Detailed activity documentation:

- [Activity 01 — Application Review](docs/code0/activity-01-review.md)

### Independent Verification

AI-generated recommendations were not accepted automatically.

For example, an initial recommendation suggested that passwords
might be stored in plaintext. Independent source code inspection
confirmed that bcrypt password hashing was already implemented.

The review helped identify authentication validation, authorization,
file upload restrictions and error handling as areas requiring
additional attention.

### AI-Assisted Development Limitations

Further Code0 activities were temporarily blocked by the
organization's Code0 usage allowance.

Development and testing continued independently of Code0 during
this period.

Only activities actually performed using Code0 are included in
the documented Code0 activity list.

---



## 📈 Development Improvements

The existing DishDrop application was enhanced during the assessment
preparation to improve reliability, authentication and maintainability.

| Area | Improvement |
|------|-------------|
| Authentication | Improved JWT handling and expiration |
| Authorization | Added explicit role verification |
| Registration | Improved input validation |
| Password Security | Added password length validation |
| Error Handling | Improved authentication error responses |
| Session Management | Improved authentication cookie configuration |
| CORS | Improved local development configuration |
| Repository | Removed tracked environment and dependency files |
| Documentation | Added Code0 review and technical documentation |
| Automated Testing | Implemented Jest and Supertest authentication tests |
| Verification | Manual functional testing and 12 successful automated API tests |

The project retains its original Git history to maintain transparency
regarding existing functionality and subsequent improvements.

---

## 📸 Application Screenshots

### User Login
![User Login](backend/docs/screenshots/userLogin.png)

### User Registration
![User Registration](backend/docs/screenshots/userRegister.png)

### Food Partner Registration
![Food Partner Registration](backend/docs/screenshots/foodPartner-Register.png)

### Food Discovery Feed
![Food Discovery Feed](backend/docs/screenshots/foodFeed.png)

### Saved Food Items
![Saved Food Items](backend/docs/screenshots/foodSaved.png)

### Food Partner Profile
![Food Partner Profile](backend/docs/screenshots/foodPartner-profile.png)

### Food Video Upload
![Food Video Upload](backend/docs/screenshots/createFood.png)

---

## ⚠️ Known Limitations

The application is currently intended as a functional development
prototype.

The following areas require further improvement before a
production-level deployment:

- Expand automated testing coverage beyond authentication to include
  database integration, protected routes, food uploads and frontend
  end-to-end testing.
- Centralized application-wide error handling.
- API rate limiting and security headers.
- File upload size and MIME type restrictions.
- More restrictive production CORS configuration.
- Improved search and filtering functionality.
- Enhanced accessibility and responsive design verification.
- Dependency vulnerability review and remediation.
- Production deployment and monitoring.
- Previously tracked environment files require credential rotation
  and Git history remediation.

These limitations are documented to provide transparency regarding
the current implementation and future development opportunities.

---

## 🔮 Future Enhancements

- Food discovery based on categories and preferences.
- Location-based food partner discovery.
- Search and advanced filtering.
- Improved social interaction features.
- Food partner analytics dashboard.
- Personalized food recommendations.
- Video optimization and pagination.
- Expanded automated API testing.
- Automated testing with CI/CD integration.
- Production-ready deployment.
- Application monitoring and logging.

---

## 📚 Key Learnings

Developing and improving DishDrop provided practical experience in:

- Full-stack MERN application development.
- REST API design and frontend-backend integration.
- MongoDB database operations.
- Authentication and role-based authorization.
- Cloud-based video storage.
- React component-based development.
- Backend validation and error handling.
- Automated API testing using Jest and Supertest.
- Database mocking for isolated testing.
- JWT validation and session management.
- Git version control and repository management.
- AI-assisted development with independent technical verification.

---

## 👩‍💻 Developer

**Ishika**

GitHub: [ishika320](https://github.com/ishika320)

Repository: [DishDrop](https://github.com/ishika320/DishDrop)

---

## 📄 License

Refer to the [LICENSE](LICENSE) file for licensing information.

---

## 🙏 Acknowledgements

- React
- Node.js
- Express.js
- MongoDB
- ImageKit
- Jest
- Supertest
- Code0
- Open-source development community

---

**DishDrop — Discover food, one reel at a time.**

