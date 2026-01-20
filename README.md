# LibManager Pro - API Tester

A modern, full-featured admin dashboard for managing a library system. This React application provides a comprehensive interface to test and interact with a Spring Boot REST API backend for book management, user registration, and loan tracking.

## 🎯 Overview

LibManager Pro is a professional library management system frontend that allows administrators to:
- **Manage Books**: Add, view, and remove books from the library inventory
- **Manage Users**: Register and manage library members
- **Track Loans**: Create checkouts, track borrowed books, and process returns

The application is designed as an API testing tool that integrates seamlessly with a Spring Boot backend API.

### 🔗 Backend API Repository
**Spring Boot Library API**: [https://github.com/Heritier205/spring_Library_API.git](https://github.com/Heritier205/spring_Library_API.git)

This frontend application connects to the Spring Boot API backend. Make sure to clone and run the API repository alongside this application.

## ✨ Features

### 📚 Book Management
- **Add Books**: Register new books with title and author information
- **Track Availability**: Monitor which books are available or borrowed
- **Delete Books**: Remove books from inventory
- **Real-time Inventory**: Synchronized list of all library books

### 👥 User Management
- **Register Members**: Add new library members with name and email
- **Member Directory**: View all registered library users
- **Delete Users**: Remove user accounts (with loan validation)

### 🔄 Loan Management
- **Create Checkouts**: Issue books to members with automatic loan date tracking
- **Return Books**: Process book returns with custom return dates
- **Loan Status**: Track ongoing and completed loans
- **Availability Filter**: Automatically fetches only available books for checkout

## 🛠️ Tech Stack

- **Frontend Framework**: React 19.2.3
- **Language**: TypeScript ~5.8.2
- **Build Tool**: Vite 6.2.0
- **Styling**: Tailwind CSS (via utility classes)
- **UI Framework**: FontAwesome Icons for intuitive visuals

## 📦 Project Structure

```
libmanager-pro---api-tester/
├── App.tsx                 # Main application component
├── index.tsx              # Application entry point
├── index.html             # HTML template
├── types.ts               # TypeScript interfaces and enums
├── vite.config.ts         # Vite configuration
├── package.json           # Project dependencies
├── tsconfig.json          # TypeScript configuration
├── metadata.json          # Project metadata
│
├── components/
│   ├── Dashboard.tsx      # Main dashboard with tab navigation
│   ├── BookManager.tsx    # Book CRUD operations
│   ├── UserManager.tsx    # User management interface
│   └── LoanManager.tsx    # Loan checkout and return tracking
│
└── services/
    └── apiService.ts      # API client with all endpoints
```

## 🚀 Getting Started

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn
- Spring Boot API running on `http://localhost:8080` (default)

### Installation

1. **Clone or extract the project**
   ```bash
   cd libmanager-pro---api-tester
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```
   The application will be available at `http://localhost:5173`

### Production Build

```bash
npm run build
```

The optimized production build will be in the `dist/` directory.

## ⚙️ Configuration

### API Base URL
The application connects to a Spring Boot API at `http://localhost:8080` by default. You can change this:

1. **Via Dashboard UI**: Use the API Base URL input in the sidebar
2. **Programmatically**: Call `setApiBaseUrl()` from the `apiService`

```typescript
import { setApiBaseUrl } from './services/apiService';
setApiBaseUrl('https://your-api-endpoint.com');
```

## 📡 API Integration

### Core API Endpoints

The application interfaces with the following Spring Boot endpoints:

#### Books
- `GET /books` - Retrieve all books
- `GET /books/:id` - Get specific book
- `POST /books` - Create new book
- `PATCH /books/:id` - Update book details
- `DELETE /books/:id` - Remove book

#### Users
- `GET /users` - Retrieve all users
- `GET /users/:id` - Get specific user
- `POST /users` - Register new user
- `DELETE /users/:id` - Remove user

#### Loans
- `GET /loans` - Retrieve all loans
- `GET /users/:userId/loans` - Get user's loans
- `POST /loans` - Create new loan/checkout
- `PATCH /loans/:id/return` - Mark loan as returned

### Data Models

**Book**
```typescript
{
  id?: number;
  title: string;
  author: string;
  available: boolean;
}
```

**User**
```typescript
{
  id?: number;
  name: string;
  email: string;
}
```

**Loan**
```typescript
{
  id?: number;
  loanDate?: string;
  returnDate?: string | null;
  book: { id: number };
  user: { id: number };
  status?: 'EN_COURS' | 'TERMINE';
}
```

## 🎨 UI/UX Design

The dashboard features:
- **Responsive Layout**: Works on desktop, tablet, and mobile devices
- **Dark Sidebar**: Professional dark theme navigation
- **Tab-based Interface**: Easy switching between Books, Users, and Loans
- **Real-time Feedback**: Error alerts and loading states
- **Inline Actions**: Quick delete and return buttons
- **Form Validation**: Client-side validation for all inputs
- **Status Indicators**: Color-coded availability and loan status badges

## 🔒 Error Handling

The application includes comprehensive error handling:
- **Network Errors**: Displays user-friendly error messages
- **Validation Errors**: Prevents invalid data submission
- **API Errors**: Catches and displays server-side error responses
- **Confirmation Dialogs**: Prevents accidental deletions

## 📋 Key Components

### Dashboard Component
The main shell providing:
- Sidebar navigation with three tabs: Books, Users, Loans
- API Base URL configuration input
- Header with connection status indicator
- Responsive layout for all screen sizes

### Book Manager Component
Handles all book-related operations:
- Form to add new books (title + author)
- Table displaying all books with availability status
- Delete functionality with confirmation
- Real-time data synchronization
- Error handling and loading states

### User Manager Component
Manages library members:
- Registration form for new users (name + email)
- User directory table
- Member deletion with validation
- Avatar placeholder for each user
- Error handling for failed operations

### Loan Manager Component
Processes book checkouts and returns:
- Dropdown selectors for available books and users
- Automatic loan date setting
- Return date picker for processing returns
- Real-time sync of loans and availability
- Status badges showing loan completion state

## 🧪 Testing the API

1. Start your Spring Boot backend API
2. Run the development server: `npm run dev`
3. Use the dashboard to:
   - Create test books and users
   - Simulate book checkouts and returns
   - Verify API response handling
   - Test error scenarios

## 💡 How It Works

1. **On Load**: The application fetches books, users, and loans from the API
2. **Creating Resources**: Forms submit data to the API via POST/PATCH requests
3. **Deleting Resources**: Delete buttons trigger confirmation dialogs before API calls
4. **Updating Data**: After each operation, the UI refreshes to reflect API state
5. **Error Handling**: All failed requests display readable error messages to the user

## 📝 Notes

- The application requires the Spring Boot API to be running
- Loans cannot be created with books that are not available
- Users cannot be deleted if they have active loans
- All timestamps are in ISO 8601 format
- The app uses modern browser features (ES2020+)
- Tailwind CSS is included via CDN for styling

## 🔧 Development

### Available Scripts

- `npm run dev` - Start Vite development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build locally

### Tech Details

- **HTTP Client**: Fetch API (no external HTTP libraries)
- **State Management**: React Hooks (useState, useEffect)
- **Component Architecture**: Functional components with TypeScript
- **Styling**: Utility-first Tailwind CSS with responsive design

## 📄 Generated With

The **API backend** (Spring Boot) was built from scratch by the developer with full custom implementation.

The **frontend testing dashboard** was scaffolded with **Google AI Studio** for rapid development, then **customized and modified** by the developer to match the exact API specifications and requirements.

### Modifications Made
- Enhanced UI/UX components
- Refined API service layer to match Spring Boot endpoints
- Improved error handling and validation
- Custom styling and layout adjustments
- Additional features and optimizations

---

**Built for testing and managing library systems with ease!** 📚✨

