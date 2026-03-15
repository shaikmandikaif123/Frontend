# Leave Management System - Frontend

A modern, responsive Angular-based Leave Management System frontend with role-based access for employees and managers.

## 🚀 Features

### For Employees
- **Authentication**: Secure signup and login with JWT tokens
- **Dashboard**: Quick overview of leave status and balance
- **Apply Leave**: Request leaves with detailed information
- **Leave Balance**: View available sick, casual, and earned leaves
- **Holiday Calendar**: Browse company holidays and plan leaves accordingly
- **Leave History**: Track all leave requests and their approval status

### For Managers
- **Manager Login**: Secure authentication for managers
- **Approval Dashboard**: View and manage pending leave requests
- **Approve/Reject Leaves**: Approve with notes or reject with reasons
- **Holiday Calendar**: View company holidays

### General Features
- Responsive design (mobile, tablet, desktop)
- Tailwind CSS styling
- Working days calculation (excluding weekends and holidays)
- Real-time notifications
- Error handling and logging
- Clean code architecture with DTOs and services

## 📁 Project Structure

```
src/app/
├── core/                          # Core module
│   ├── guards/
│   │   ├── auth.guard.ts         # Authentication guard
│   │   └── manager.guard.ts      # Manager-only routes guard
│   │
│   ├── interceptors/
│   │   ├── logging.interceptor.ts   # HTTP request logging
│   │   └── error.interceptor.ts     # Global error handling
│   │
│   ├── services/
│   │   ├── auth.service.ts        # Authentication & authorization
│   │   ├── leave.service.ts       # Leave management
│   │   ├── holiday.service.ts     # Holiday operations
│   │   └── logger.service.ts      # Logging service
│   │
│   └── models/
│       ├── user.model.ts          # User & auth DTOs
│       ├── leave.model.ts         # Leave-related DTOs
│       └── holiday.model.ts       # Holiday DTOs
│
├── shared/
│   └── navbar/
│       ├── navbar.component.ts
│       ├── navbar.component.html
│       ├── navbar.component.css
│       └── navbar.component.spec.ts
│
├── pages/
│   ├── home/                      # Landing page
│   ├── login/                     # Manager login
│   ├── signup/                    # Employee signup
│   ├── dashboard/                 # User dashboard
│   ├── apply-leave/               # Leave application form
│   ├── leave-balance/             # Leave balance view
│   ├── manager-approval/          # Leave approval page
│   └── holiday-calendar/          # Holiday calendar view
│
├── app-routing.module.ts          # Route definitions
├── app.component.ts               # Root component
├── app.module.ts                  # Main module
└── app.component.html
```

## 🔐 Authentication Flow

```
Home Page
    ├── Manager Login → Manager Dashboard → Approve Leaves
    │
    └── Employee Signup → Employee Dashboard → Apply Leave → Manager Approval
```

## 📋 User Roles

### Employee
- Can view own dashboard
- Can apply for leaves
- Can check leave balance
- Can view holiday calendar
- Can track leave requests

### Manager
- Can view all pending leave requests
- Can approve/reject leaves
- Can provide approval/rejection reasons
- Can view holiday calendar

## 🛠️ Technology Stack

- **Framework**: Angular 14+
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **HTTP Client**: HttpClientModule
- **Forms**: Reactive Forms & Template Forms
- **State Management**: RxJS Observables
- **Testing**: Jasmine & Karma

## 📦 Installation & Setup

### Prerequisites
- Node.js (v14+)
- npm (v6+)
- Angular CLI (v14+)

### Installation Steps

1. **Clone the repository**
   ```bash
   cd LeaveManagement
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Configure API endpoint**
   - Edit `src/environments/environment.ts`
   - Update `apiUrl` to point to your backend

4. **Install Tailwind CSS** (if not already configured)
   ```bash
   npm install -D tailwindcss postcss autoprefixer
   npx tailwindcss init -p
   ```

5. **Configure Tailwind**
   - Update `tailwind.config.js` template paths:
   ```javascript
   content: [
     "./src/**/*.{html,ts}",
   ]
   ```

6. **Start the development server**
   ```bash
   ng serve
   ```

7. **Open browser**
   - Navigate to `http://localhost:4200`

## 🔑 Key Services

### AuthService
- User login/signup
- Token management
- Current user tracking
- Role checking

### LeaveService
- Apply for leave
- Fetch leave history
- Get leave balance
- Approve/reject leaves
- Cancel leaves

### HolidayService
- Fetch holidays
- Check if date is holiday
- Check if date is weekend
- Holiday caching

### LoggerService
- Console logging with timestamps
- Log levels (DEBUG, INFO, WARN, ERROR)
- Configurable log levels

## 🛡️ Guards

### AuthGuard
- Protects authenticated routes
- Redirects to login if not authenticated
- Stores return URL for redirect after login

### ManagerGuard
- Protects manager-only routes
- Checks if user has MANAGER role
- Redirects to dashboard if insufficient permissions

## 🌐 HTTP Interceptors

### LoggingInterceptor
- Logs all HTTP requests
- Logs response status and duration
- Logs errors

### ErrorInterceptor
- Global error handling
- Handles 401 (unauthorized) - logs out user
- Handles 403 (forbidden) - redirects to dashboard
- Provides user-friendly error messages

## 📝 Models & DTOs

### User Model
```typescript
interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  department: string;
  dateOfJoining: Date;
}

enum UserRole {
  EMPLOYEE = 'EMPLOYEE',
  MANAGER = 'MANAGER',
  ADMIN = 'ADMIN'
}
```

### Leave Model
```typescript
interface Leave {
  id: string;
  employeeId: string;
  leaveType: LeaveType;
  startDate: Date;
  endDate: Date;
  reason: string;
  status: LeaveStatus;
  appliedDate: Date;
}

enum LeaveType {
  SICK = 'SICK',
  CASUAL = 'CASUAL',
  EARNED = 'EARNED',
  PERSONAL = 'PERSONAL',
  MATERNITY = 'MATERNITY'
}

enum LeaveStatus {
  PENDING = 'PENDING',
  APPROVED = 'APPROVED',
  REJECTED = 'REJECTED',
  CANCELLED = 'CANCELLED'
}
```

### Holiday Model
```typescript
interface Holiday {
  id: string;
  name: string;
  date: Date;
  type: HolidayType;
  description: string;
}

enum HolidayType {
  NATIONAL = 'NATIONAL',
  OPTIONAL = 'OPTIONAL',
  RESTRICTED = 'RESTRICTED'
}
```

## 🚀 Building for Production

```bash
# Build the project
ng build --configuration production

# Output will be in dist/leave-management-frontend
```

## 🧪 Running Tests

```bash
# Run unit tests
ng test

# Run tests with coverage
ng test --code-coverage
```

## 📱 Responsive Design

The application is fully responsive with Tailwind CSS:
- **Mobile**: 320px and up
- **Tablet**: 768px and up
- **Desktop**: 1024px and up

## 🎨 UI Components

All components use Tailwind CSS classes for consistent styling:
- Forms with validation
- Cards and sections
- Buttons and links
- Navigation
- Tables
- Modals and alerts

## 🔄 State Management with RxJS

Services use RxJS Observables for reactive state management:
- `BehaviorSubject` for current user tracking
- `Observable` for data streams
- `tap` operator for side effects
- `catchError` for error handling

## 📊 Working Days Calculation

Working days are calculated as:
- Total days between start and end date
- Excluding weekends (Saturday and Sunday)
- Excluding company holidays

## 🎯 Role-Based Features

### Employee Features
- View own dashboard
- Apply for leave
- Check leave balance
- View holiday calendar
- Track leave requests

### Manager Features
- View all pending leaves
- Approve leaves
- Reject leaves with reasons
- View employee leave requests
- View holiday calendar

## ⚡ Performance Optimizations

- Lazy loading of modules (optional)
- HTTP caching strategies
- Efficient change detection
- OnPush strategy compatibility

## 🐛 Error Handling

- User-friendly error messages
- HTTP error interceptor
- Form validation
- Service error handling
- Logging of all errors

## 🔒 Security Features

- JWT token-based authentication
- HttpOnly cookie support
- CORS handling
- Role-based access control
- Input validation
- Error interceptor for 401/403

## 📚 API Integration

The frontend expects the following API endpoints:

### Authentication
- `POST /api/auth/login` - User login
- `POST /api/auth/signup` - User signup

### Leave Management
- `GET /api/leaves/employee/{employeeId}` - Get employee leaves
- `GET /api/leaves/balance/{employeeId}` - Get leave balance
- `POST /api/leaves/apply` - Apply for leave
- `GET /api/leaves/pending` - Get pending leaves (manager)
- `POST /api/leaves/approve` - Approve leave (manager)
- `POST /api/leaves/reject` - Reject leave (manager)
- `POST /api/leaves/cancel/{leaveId}` - Cancel leave

### Holidays
- `GET /api/holidays` - Get all holidays
- `GET /api/holidays?year={year}` - Get holidays by year
- `GET /api/holidays?month={month}&year={year}` - Get holidays by month

## 📖 Demo Credentials

For testing purposes, use:
- **Manager Email**: manager@example.com
- **Manager Password**: password123

## 🤝 Contributing

1. Follow the established code structure
2. Use meaningful variable names
3. Add unit tests for new features
4. Keep components small and focused
5. Use services for business logic

## 📝 Code Style

- Use TypeScript strict mode
- Follow Angular style guide
- Use reactive forms
- Keep components small (<400 lines)
- DRY principle
- SOLID principles

## 🔗 Useful Commands

```bash
# Generate a new component
ng generate component pages/my-component

# Generate a service
ng generate service core/services/my-service

# Generate a guard
ng generate guard core/guards/my-guard

# Serve with live reload
ng serve

# Build for production
ng build --configuration production

# Run linter
ng lint

# Format code
ng format
```

## 📄 License

This project is open source and available under the MIT License.

## 💬 Support

For issues or questions, please contact the development team or refer to the documentation.

---

**Made with ❤️ for better leave management**
