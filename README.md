# SpendWise – Personal Expense Tracker

A full-stack personal finance management application built using the MERN stack.

SpendWise helps users keep track of their income and expenses, monitor their available balance, and view their financial activity through a single dashboard.

## About the Project

Managing personal finances becomes difficult when income and expenses are recorded in different places. SpendWise was developed to make this process simpler by bringing financial records together in one application.

Users can create an account, log in securely, add income and expense records, and monitor their financial summary. Each user's financial records are associated with their own account.

This project was developed as part of the **Frigga Cloud Software Developer Intern Technical Assessment.

## Features

### 1. User Authentication
- New user registration.
- Login using email and password.
- Password hashing using bcryptjs.
- JWT-based authentication.
- Protected API endpoints.

### 2. Dashboard
- Displays total income.
- Displays total expenses.
- Calculates the available balance.
- Provides a summary of financial activity.

### 3. Income Management
- Add income records.
- Store income information in MongoDB.
- Retrieve income records belonging to the logged-in user.

### 4. Expense Management
- Add expense records.
- Store expense information in MongoDB.
- Retrieve expense records belonging to the logged-in user.

### 5. Transactions
- View recorded financial transactions.
- Retrieve user-specific transaction information.

### 6. Analytics
- Access financial information through the analytics section.

### 7. Account Management
- View account information.
- Logout from the application.
- Maintain authentication state using the saved login session.

## Tech Stack

### Frontend
- **React.js** – Building the user interface and reusable components.
- **Vite** – Frontend development server and production build.
- **JavaScript** – Application logic and functionality.
- **CSS** – Styling and responsive layouts.
- **Axios** – Connecting the frontend with backend APIs.
- **Lucide React** – Icons used throughout the application.

### Backend
- **Node.js** – Running the server-side application.
- **Express.js** – Creating REST API endpoints and handling requests.
- **Mongoose** – Managing MongoDB data models and database operations.

### Database and Security
- **MongoDB Atlas** – Cloud database for storing user and financial information.
- **JWT (JSON Web Token)** – Authenticating users and protecting API routes.
- **bcryptjs** – Hashing passwords before storing them.

## Project Structure

text
Personal-Expense-Tracker/
│
├── frontend/
│   ├── src/
│   │   ├── pages/
│   │   │   ├── Dashboard.jsx
│   │   │   ├── Income.jsx
│   │   │   ├── Expense.jsx
│   │   │   ├── Transactions.jsx
│   │   │   └── Analytics.jsx
│   │   │
│   │   ├── services/
│   │   │   └── api.js
│   │   │
│   │   ├── App.jsx
│   │   └── App.css
│   │
│   └── package.json
│
├── backend/
│   ├── controllers/
│   ├── models/
│   ├── routes/
│   ├── server.js
│   └── package.json
│
├── README.md
└── .gitignore


## How It Works

SpendWise uses a React frontend and an Express backend connected to MongoDB.

The application follows this workflow:

1. A user creates an account or logs in.
2. The backend validates the credentials.
3. After successful login, the backend generates a JWT.
4. The frontend uses the token when making authenticated API requests.
5. The backend verifies the token and identifies the current user.
6. Income and expense information is saved in MongoDB with the corresponding user ownership.
7. The dashboard retrieves the user's financial information and calculates the totals.

### Architecture

text
             User
               |
               v
        React Frontend
               |
               v
         Axios Requests
               |
               v
        Express Backend
               |
               v
       JWT Authentication
               |
               v
     Controllers and Models
               |
               v
           MongoDB


## Database

MongoDB is used to store application data.

The main data entities are:

| Entity | Description |
|--------|-------------|
| User   | Stores account information |
| Income | Stores income records |
| Expense| Stores expense records |

Income and expense records are associated with the user who created them. This prevents users from accessing other users' financial records through the protected API routes.

## Installation and Setup

### Requirements

- Node.js and npm
- MongoDB Atlas account or a MongoDB instance
- Git

### 1. Clone the Repository


git clone https://github.com/murugalakshmi438/Personal-Expense-Tracker.git

cd Personal-Expense-Tracker

### 2. Install Backend Dependencies

cd backend
npm install


### 3. Install Frontend Dependencies

Open another terminal in the project directory:


cd frontend
npm install


### 4. Configure Environment Variables

Create a `.env` file inside the `backend` directory.

Add the following configuration:

env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key


Replace the placeholder values with your own MongoDB connection string and JWT secret.

Do not commit the `.env` file to GitHub.

### 5. Start the Backend

From the backend directory, run the start command configured in `backend/package.json`.

For example, if a `dev` script is configured:npm run dev

The backend runs on port 5000 when configured with the example environment above.

### 6. Start the Frontend

From the frontend directory:npm run dev


Open the local development URL displayed in the terminal. The default Vite address is:

```text
http://localhost:5173
```

## API Endpoints

The frontend communicates with the backend using REST APIs.

| Method | Endpoint | Purpose |
|---|---|---|
| POST | `/api/auth/signup` | Register a new user |
| POST | `/api/auth/login` | Authenticate a user |
| GET | `/api/dashboard` | Retrieve dashboard information |
| `/` | `/api/income` | Income operations |
| `/` | `/api/expense` | Expense operations |
| `/` | `/api/transactions` | Retrieve transaction information |
| `/` | `/api/analytics` | Retrieve analytics information |

Authenticated requests use the JWT in the Authorization header.

## Testing and Verification

During development, I checked the frontend build, backend syntax, authentication, and database integration.

The following checks were performed:

| Test Case | Result |
|---|---|
| Frontend ESLint check | Passed |
| Frontend production build | Passed |
| Backend authentication controller syntax | Passed |
| Backend user model syntax | Passed |
| User registration and login | Verified |
| Invalid login credentials | HTTP 401 returned |
| Income database persistence | Verified |
| Expense database persistence | Verified |
| Transaction retrieval | Verified |
| Dashboard total calculations | Verified |
| User-specific data isolation | Verified |
| Access to another user's records | Blocked |

### Integration Test Results

Two disposable test accounts were used to verify data separation.

The first test account was used to create income and expense records. The backend returned the saved records, and the dashboard calculations matched the stored data.

The second test account could not access or modify the first account's financial records.

The integration test also checked that invalid login credentials were rejected.

**Testing limitation:** Automated browser-based end-to-end testing and complete cross-browser visual testing were not performed.

## AI-Assisted Development – Code0

Code0 was used as part of the development process through the VS Code extension.

I used it to inspect the existing code, identify integration issues, make targeted changes, and verify important backend workflows.

### Development Activities

1. Authentication and API Integration

- Inspected the existing frontend and backend authentication flow.
- Identified inconsistencies in email handling and API configuration.
- Worked on consistent email normalization and API configuration.
- Verified the frontend lint and production build.

2. JWT Session Handling

- Reviewed how authentication tokens were stored and used.
- Improved saved-token validation when the application starts.
- Reviewed how invalid or expired sessions are handled.
- Checked the resulting frontend changes.

3. My Account and Logout
- Worked on the My Account section to display user information.
- Connected logout functionality across the account panel, sidebar, and dashboard.
- Reviewed the changes and ran the frontend checks.

4. Income, Expense and Dashboard Integration

- Inspected the connection between finance pages, backend APIs, and MongoDB.
- Verified that income and expense records were saved and retrieved.
- Checked transaction retrieval and dashboard calculations using disposable test data.

5. User Data Security

- Tested whether one account could access another account's financial records.
- Checked ownership restrictions on update and delete operations.
- Verified that the second test account could not access or modify the first account's records.

### My Role in AI-Assisted Development

Code0 helped with code inspection, implementation suggestions, debugging, and integration testing.

I reviewed the proposed changes, checked build and lint results, and examined the API test results to understand how the application works.

I used AI assistance as a development tool rather than treating generated code as automatically correct.

## Current Limitations

- Automated browser-based end-to-end testing has not been completed.
- The application requires a working backend and MongoDB connection.
- Production deployment and a live demo require separate hosting configuration.

## Future Improvements

- Monthly income and expense reports.
- Budget management and spending alerts.
- Export transactions as CSV or PDF.
- More detailed financial charts.
- Additional financial insights.

## Author

**Muruga Lakshmi**

GitHub: [murugalakshmi438](https://github.com/murugalakshmi438)

**Project:** SpendWise – Personal Expense Tracker

Developed for the Frigga Cloud Software Developer Intern Technical Assessment.