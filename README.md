# IELTS Center Management System - Frontend

A modern React-based web application for managing IELTS test centers, including student management, invoicing, course administration, and comprehensive reporting.

## Overview

This frontend application provides a complete management interface for IELTS testing centers. It enables administrators and center staff to manage students, courses, teachers, staff, invoices, and generate detailed reports with print support.

## Features

- **Authentication & Authorization**: Secure login and role-based access control
- **Student Management**: Create, edit, view, and manage student profiles and details
- **Invoice Management**: Generate, track, and print invoices and money receipts
- **Debit Management**: Manage financial debits with printing capabilities
- **Course Administration**: Create and manage IELTS courses
- **Staff & Teacher Management**: Manage staff and teacher information
- **Dashboard**: Role-based dashboards for super admins and center managers
- **Reporting**: Generate and export reports with jsPDF
- **Approval Workflow**: Pending approval system for new registrations

## Tech Stack

### Core Framework
- **React** 19.2.0 - UI library
- **React Router DOM** 7.12.0 - Client-side routing
- **Vite** 7.2.4 - Build tool and development server

### Styling & UI
- **Tailwind CSS** 4.1.18 - Utility-first CSS framework
- **PostCSS** 8.5.6 - CSS transformation tool
- **Autoprefixer** 10.4.23 - Vendor prefix support

### HTTP & API
- **Axios** 1.13.2 - Promise-based HTTP client

### Document Generation
- **jsPDF** 4.2.0 - PDF generation library
- **jsPDF AutoTable** 5.0.7 - PDF table generation

### Development Tools
- **ESLint** 9.39.1 - Code linting and quality
- **TypeScript Types** - Type safety support

## Prerequisites

- **Node.js** 16.x or higher
- **npm** 8.x or higher (or yarn/pnpm)
- **Backend API** running on `http://localhost:5050/api/v1` (or configured via `VITE_API_URL`)

## Installation & Setup

### 1. Clone and Install Dependencies

```bash
# Navigate to the frontend directory
cd frontend

# Install dependencies
npm install
```

### 2. Environment Configuration

Create a `.env` file in the frontend root directory (optional):

```env
# API Base URL (defaults to http://localhost:5050/api/v1 if not set)
VITE_API_URL=http://localhost:5050/api/v1
```

**Note**: The backend API runs on port 5050. Adjust `VITE_API_URL` if your backend runs on a different port or host.

## Running the Application

### Development Server

Start the development server with hot module reloading:

```bash
npm run dev
```

The application will be available at `http://localhost:5173` (or the next available port).

### Production Build

Build the application for production:

```bash
npm run build
```

Output files will be generated in the `dist/` directory.

### Preview Production Build

Preview the production build locally:

```bash
npm run preview
```

### Code Quality

Run ESLint to check code quality:

```bash
npm run lint
```

## Project Structure

```
src/
├── api/                    # API integration
│   ├── admin.api.js       # Admin endpoints
│   ├── auth.api.js        # Authentication endpoints
│   ├── axios.js           # Axios configuration
│   ├── course.api.js      # Course management endpoints
│   ├── debit.api.js       # Debit endpoints
│   ├── invoice.api.js     # Invoice endpoints
│   ├── reports.api.js     # Reports endpoints
│   ├── staff.api.js       # Staff endpoints
│   ├── student.api.js     # Student endpoints
│   └── teacher.api.js     # Teacher endpoints
│
├── components/            # Reusable React components
│   ├── common/           # Common utilities
│   │   ├── ErrorMessage.jsx
│   │   ├── Loading.jsx
│   │   └── ProtectedRoute.jsx
│   ├── layout/           # Layout components
│   │   ├── MainLayout.jsx
│   │   ├── Navbar.jsx
│   │   └── Sidebar.jsx
│   └── reports/          # Report components
│       └── Reports.jsx
│
├── context/              # React Context for state management
│   └── AuthContext.jsx   # Authentication context
│
├── pages/                # Page components organized by feature
│   ├── admin/            # Admin dashboard
│   ├── auth/             # Authentication pages (Login, Register, etc.)
│   ├── courses/          # Course management pages
│   ├── dashboard/        # Center dashboard
│   ├── debits/           # Debit management pages
│   ├── invoices/         # Invoice management pages
│   ├── staff/            # Staff management pages
│   ├── students/         # Student management pages
│   └── teachers/         # Teacher management pages
│
├── routes/               # Route configuration
│   └── AppRoutes.jsx     # Application route definitions
│
├── styles/               # Global styles
│   └── moneyReceipt.css  # Money receipt styling
│
├── utils/                # Utility functions
│   ├── calcTotal.js      # Total calculation utilities
│   └── printHelper.js    # Print and PDF utilities
│
├── App.jsx               # Root component
├── index.css             # Global styles
└── main.jsx              # Application entry point
```

## Key Pages & Features

### Authentication
- **Login** (`/login`) - User authentication
- **Register** (`/register`) - New user registration
- **Waiting Approval** (`/waiting-approval`) - Pending admin approval status

### Management Features
- **Students** - List, create, edit, and view student details
- **Invoices** - Create, view, print, and manage student invoices
- **Debits** - Track and manage center debits with print support
- **Courses** - Create and manage IELTS courses
- **Teachers** - Manage teacher information
- **Staff** - Manage staff members
- **Reports** - Generate center reports

### Dashboards
- **Super Admin Dashboard** - System-wide administration
- **Center Dashboard** - Center-specific management overview

## API Integration

The application communicates with a backend API for all data operations. The API base URL can be configured via:

1. **Environment Variable**: `VITE_API_URL` in `.env` file
2. **Default**: `http://localhost:5050/api/v1`

Example API structure:
```javascript
// Authentication
POST /auth/login
POST /auth/register

// Students
GET /students
POST /students
GET /students/:id
PUT /students/:id

// Invoices
GET /invoices
POST /invoices
GET /invoices/:id

// And more...
```

## State Management

The application uses:
- **React Context** for authentication state (`AuthContext`)
- **Component State** (useState) for local UI state
- **Props Drilling** for component communication

## Styling

- **Tailwind CSS** is configured for utility-first styling
- **Global styles** are in `src/index.css`
- **Feature-specific styles** are organized in `src/styles/`
- **Custom CSS** in feature-specific CSS files as needed

## Development Workflow

### Adding a New Feature

1. Create page component in `src/pages/feature/`
2. Add API calls in `src/api/feature.api.js`
3. Create route in `src/routes/AppRoutes.jsx`
4. Use ProtectedRoute for restricted access
5. Style with Tailwind CSS

### Protected Routes

Use the `ProtectedRoute` component to restrict access based on user roles:

```jsx
<Route element={<ProtectedRoute requiredRoles={['admin']} />}>
  <Route path="/admin" element={<AdminPage />} />
</Route>
```

## Print & PDF Generation

The application includes utilities for generating PDFs:
- **jsPDF** for PDF creation
- **jsPDF AutoTable** for table generation
- Print helpers in `src/utils/printHelper.js`

Supported print documents:
- Invoices
- Money receipts
- Debits
- Reports

## Error Handling

- **ErrorMessage Component** - Displays error messages to users
- **Loading Component** - Shows loading states
- **Try-Catch** in API calls for error handling
- **Axios interceptors** for request/response handling

## Browser Support

The application supports modern browsers:
- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)

## Deployment

The application can be deployed to various platforms:

### Netlify (Pre-configured)
The project includes `netlify.toml` for Netlify deployment:

```bash
npm run build
# Deploy the dist/ directory
```

### Other Platforms
1. Build: `npm run build`
2. Upload `dist/` directory to your hosting
3. Configure server redirects to route to `index.html` for client-side routing

### Environment for Production
Set `VITE_API_URL` to your production API URL before building.

## Troubleshooting

### API Connection Issues
- Verify backend is running on the configured port
- Check `VITE_API_URL` environment variable
- Ensure CORS is configured on backend

### Build Errors
- Clear node_modules: `rm -r node_modules && npm install`
- Clear Vite cache: `rm -r node_modules/.vite`
- Check Node.js version: `node --version`

### Port Already in Use
- Change Vite port: `npm run dev -- --port 3000`
- Or kill process using the port

## Contributing

1. Create a feature branch
2. Make your changes
3. Run linter: `npm run lint`
4. Build: `npm run build`
5. Test locally
6. Submit pull request

## License

This project is part of the IELTS Center Management System.

## Support

For issues or questions, contact the development team or refer to the project documentation.

---

**Last Updated**: May 2026
**Version**: 0.0.0
