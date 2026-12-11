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
- Secure session-based access using JWT cookies.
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

---

## 🛠️ Technology Stack

| Layer | Technologies |
|-------|-------------|
| Frontend | React.js, Vite |
| Routing | React Router |
| Styling | CSS |
| Backend | Node.js, Express.js |
| Database | MongoDB, Mongoose |
| Authentication | JWT, bcrypt |
| Media Storage | ImageKit |
| File Upload | Multer |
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
    C --> D[Authentication Middleware]
    D --> E[Controllers and Business Logic]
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
3. Authentication middleware verifies JWT tokens and user roles.
4. Controllers process requests and implement application logic.
5. MongoDB stores user accounts, food partner information and food data.
6. ImageKit handles cloud-based media storage and delivery.
7. The backend returns responses that are rendered by the frontend.

---

## 📂 Project Structure

```text
DishDrop/
│
├── backend/
│   ├── src/
│   │   ├── controllers/
│   │   ├── db/
│   │   ├── middlewares/
│   │   ├── models/
│   │   ├── routes/
│   │   └── app.js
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
starting the frontend.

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
7. Log out securely.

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

Protected operations use authentication middleware to verify the
requester's identity and role.

---

## 🔐 Security and Validation

The application includes the following authentication and security
improvements:

### Authentication

- Password hashing using bcrypt.
- JWT-based authentication with token expiration.
- HTTP-only authentication cookies.
- Secure cookie configuration for production environments.
- JWT signature verification.
- Role-specific authorization for users and food partners.
- Account existence verification for authenticated requests.
- Password hashes excluded from authenticated account responses.

### Input Validation

- Required field validation during authentication.
- Email format validation.
- Minimum password length for new registrations.
- Password length checks compatible with bcrypt.
- Food partner phone number validation.
- Duplicate account error handling.
- Authentication error responses.

### Repository Security

- Environment variables are excluded from Git tracking.
- Installed dependencies are excluded from Git tracking.
- An example environment configuration is provided for local setup.

These measures improve the application's authentication security.
Additional production-level security improvements are identified in
the Known Limitations section.

---

## 🧪 Testing and Verification

The application has been manually tested in a local development
environment.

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

### Additional Test Scenarios

The following scenarios require further verification:

- Registration with missing required fields.
- Registration with invalid email addresses.
- Registration with weak passwords.
- Duplicate account registration.
- Login with incorrect credentials.
- Access to protected routes without authentication.
- Access using an incorrect user role.
- Access using expired or invalid JWT tokens.
- Invalid file types and oversized file uploads.

### Testing Approach

Manual functional testing was performed by running the frontend and
backend locally and interacting with the application.

Backend syntax validation was also performed using Node.js.

A comprehensive automated unit and integration testing suite is
currently a planned improvement.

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
6. Verifying implemented changes through manual testing.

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

Only activities actually performed using Code0 are included in
this section.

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
| Documentation | Added Code0 review documentation |
| Verification | Performed manual functional testing |

The project retains its original Git history to maintain transparency
regarding existing functionality and subsequent improvements.

---

## 📸 Application Screenshots

### User Login

<!-- Add user login screenshot here -->

### User Registration

<!-- Add user registration screenshot here -->

### Food Discovery Feed

<!-- Add food reel feed screenshot here -->

### Saved Food Items

<!-- Add saved food items screenshot here -->

### Food Partner Profile

<!-- Add food partner profile screenshot here -->

### Food Video Upload

<!-- Add food video upload screenshot here -->

---

## ⚠️ Known Limitations

The application is currently intended as a functional development
prototype.

The following areas require further improvement before a
production-level deployment:

- Comprehensive automated unit and integration testing.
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
- Automated testing with CI/CD integration.
- Production-ready deployment.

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
- Code0
- Open-source development community

---

**DishDrop — Discover food, one reel at a time.**

**Other Tools**
- Axios
- Git & GitHub
- Vercel (deployment)

