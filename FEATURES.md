# Complete Feature Documentation

## 🎯 System Overview

The Leave Management System is a comprehensive Angular-based application that streamlines the leave request and approval process for both employees and managers.

## 👥 User Roles

### 1. Employee
- Apply for leave requests
- View leave balance
- Track leave requests
- View company holidays
- Receive notifications on leave status

### 2. Manager
- View all pending leave requests
- Approve leave requests
- Reject leave requests with reasons
- View employee details
- View company holidays

## 📄 Core Features

### ✅ Authentication & Authorization

**Features:**
- Secure login/signup system
- JWT token-based authentication
- Role-based access control (RBAC)
- Automatic token refresh/expiration
- Session management
- Secure password handling

**Files:**
- `auth.service.ts` - Authentication logic
- `auth.guard.ts` - Route protection
- `manager.guard.ts` - Manager-only route protection
- `error.interceptor.ts` - Handle 401/403 errors

**Usage:**
```typescript
// Login
this.authService.login({ email, password })

// Check authentication
if (this.authService.isAuthenticated())

// Check role
if (this.authService.isManager())
if (this.authService.isEmployee())
```

---

### 📋 Leave Management

#### Apply for Leave
- Select leave type (Sick, Casual, Earned, Personal, Maternity)
- Choose start and end dates
- Provide reason/description
- Automatic working days calculation
- Weekend and holiday exclusion

**Files:**
- `apply-leave.component.ts`
- `leave.service.ts`

**Process:**
1. Navigate to "Apply Leave"
2. Select leave type and dates
3. Enter reason
4. Submit request
5. Wait for manager approval

#### View Leave Balance
- Display available leaves by type
- Visual progress bars
- Leaves used vs. available
- Year-based tracking
- Balance summary

**Files:**
- `leave-balance.component.ts`

**Leave Types:**
- Sick Leave: For medical emergencies
- Casual Leave: For personal reasons
- Earned Leave: Annual accrual
- Personal Leave: Special occasions
- Maternity Leave: New mothers

---

### 📊 Dashboard

#### Employee Dashboard
- Quick statistics (Pending, Approved, Rejected)
- Leave balance overview
- Recent leave requests
- Quick action buttons
- Leave history table

**Files:**
- `dashboard.component.ts`

**Features:**
- Real-time leave counts
- Color-coded status badges
- Quick navigation buttons
- Responsive design

#### Manager Dashboard
- Pending leave count
- Employee details
- Leave request details
- Approval/Rejection interface
- Rejection reason form

---

### 🗓️ Holiday Calendar

**Features:**
- Monthly calendar view
- Navigate between months
- Holiday highlighting
- Weekend indication
- Holiday list display
- Leave planning assistance

**Files:**
- `holiday-calendar.component.ts`

**Functionality:**
- Click arrows to navigate months
- Red background = Holiday
- Gray background = Weekend
- Display holiday type and details
- Plan leaves around holidays

---

### ✔️ Leave Approval System

**Manager Functions:**
- View all pending requests
- Review employee information
- Check leave dates and duration
- Read leave reason
- Approve leave immediately
- Reject leave with reason

**Employee Functions:**
- Track approval status
- See rejection reasons
- View approval date
- Get notifications

**Status Flow:**
```
PENDING → APPROVED / REJECTED
   ↓
Manager reviews
   ↓
Decision made
   ↓
Employee notified
```

---

### 🎨 Navigation & UI

#### Navbar Component
- Logo and branding
- Navigation links (Role-based)
- User menu
- Logout button
- Mobile responsive hamburger menu

**Features:**
- Sticky positioning
- Active route highlighting
- Dropdown menus
- Mobile-friendly
- Role-based menu items

**Menu Items:**
- **Unauthenticated**: Login, Sign Up
- **Employee**: Dashboard, Apply Leave, Leave Balance, Calendar
- **Manager**: Dashboard, Approvals, Calendar
- **All**: Holiday Calendar, Logout

---

### 📧 Logging & Error Handling

#### Logging Service
- Timestamped logs
- Log levels (DEBUG, INFO, WARN, ERROR)
- Console logging
- Configurable log levels

#### Error Handling
- HTTP error interceptor
- User-friendly error messages
- Error logging
- Automatic logout on 401
- Redirect on 403

**Error Codes Handled:**
- 400: Bad Request
- 401: Unauthorized (Token expired)
- 403: Forbidden (No permission)
- 404: Not Found
- 500: Server Error

---

## 🔄 Data Flow

### Leave Application Flow
```
Employee
   ↓
Apply Leave (start date, end date, type, reason)
   ↓
LeaveService.applyLeave()
   ↓
Backend API /api/leaves/apply
   ↓
Database stores leave request
   ↓
Status = PENDING
   ↓
Email notification to manager
   ↓
Manager receives notification
```

### Approval Flow
```
Manager
   ↓
Views Pending Leaves
   ↓
Selects a leave request
   ↓
Reviews details
   ↓
Approve or Reject
   ↓
LeaveService.approveLeave() / rejectLeave()
   ↓
Backend updates status
   ↓
Employee notified
   ↓
History updated
```

---

## 💾 Services

### AuthService
```typescript
// Methods
login(request: UserLoginRequest): Observable<AuthResponse>
signup(request: UserSignupRequest): Observable<AuthResponse>
logout(): void
isAuthenticated(): boolean
getToken(): string | null
getCurrentUser(): User | null
isManager(): boolean
isEmployee(): boolean
```

### LeaveService
```typescript
// Methods
applyLeave(request: LeaveCreateRequest): Observable<Leave>
getMyLeaves(employeeId: string): Observable<Leave[]>
getLeaveBalance(employeeId: string): Observable<LeaveBalance>
getPendingLeaves(): Observable<Leave[]>
approveLeave(request: LeaveApprovalRequest): Observable<Leave>
rejectLeave(request: LeaveApprovalRequest): Observable<Leave>
cancelLeave(leaveId: string): Observable<Leave>
```

### HolidayService
```typescript
// Methods
loadHolidays(): void
getHolidays(): Observable<Holiday[]>
getHolidaysByYear(year: number): Observable<Holiday[]>
getHolidaysByMonth(month: number, year: number): Observable<Holiday[]>
isHoliday(date: Date): boolean
isWeekend(date: Date): boolean
```

### LoggerService
```typescript
// Methods
debug(message: string, data?: any): void
info(message: string, data?: any): void
warn(message: string, data?: any): void
error(message: string, data?: any): void
```

---

## 🎨 UI/UX Features

### Responsive Design
- Mobile First approach
- Breakpoints:
  - Mobile: 320px+
  - Tablet: 768px+
  - Desktop: 1024px+

### Tailwind CSS
- Utility-based styling
- Consistent color scheme
- Responsive classes
- Custom components
- Dark mode ready

### Accessibility
- Semantic HTML
- ARIA labels
- Keyboard navigation
- Form validation
- Error messages

### User Experience
- Loading states
- Error messages
- Success notifications
- Confirmation dialogs
- Smooth transitions
- Clear CTAs

---

## 🔐 Security Features

### Authentication
- JWT token storage (localStorage)
- Token validation on each request
- Automatic logout on invalid token
- Secure password hashing (backend)

### Authorization
- Role-based access control
- Route guards
- Angular permission checks
- Backend validation

### Data Protection
- HTTPS recommended for production
- Input validation
- XSS prevention (Angular built-in)
- CSRF protection (backend)

---

## ⚡ Performance Optimizations

- OnPush change detection strategy (ready)
- Lazy loading support
- HTTP request caching
- Observable best practices
- Memory leak prevention (unsubscribe)
- Efficient *ngFor loops
- Minimal re-renders

---

## 🧪 Testing

### Unit Tests
- Component tests
- Service tests
- Guard tests
- Interceptor tests

### Test Commands
```bash
# Run all tests
npm test

# Run with coverage
npm run test:coverage

# Run specific test
ng test --include='**/auth.service.spec.ts'
```

### Test Files Created
- `*.component.spec.ts` - Component tests
- `*.service.spec.ts` - Service tests (ready for expansion)

---

## 📦 Deployment

### Development Build
```bash
npm start
```

### Production Build
```bash
npm run build -- --configuration production
```

### Deployment Options
1. **Firebase Hosting** - Fast, simple, free
2. **Netlify** - GitHub integration, easy deployment
3. **AWS S3 + CloudFront** - Scalable, reliable
4. **Heroku** - Simple deployment with CI/CD
5. **Traditional Server** - Full control, custom setup

---

## 🌟 Best Practices Implemented

✅ **Code Organization**
- Feature-based folder structure
- Separation of concerns
- Core module for shared services
- Shared module for reusable components

✅ **TypeScript**
- Strict type checking
- Interface-based architecture
- Enums for constants
- Generic types

✅ **Angular Standards**
- Reactive Forms with RxJS
- Observable pattern
- Dependency Injection
- Component lifecycle hooks
- Route guards

✅ **Code Quality**
- Meaningful variable names
- Small, focused components
- Single Responsibility Principle
- DRY (Don't Repeat Yourself)
- SOLID principles

✅ **Error Handling**
- Global error interceptor
- Service-level error handling
- User-friendly messages
- Logging of errors

---

## 📈 Future Enhancements

Potential features to add:
- Real-time notifications (WebSocket)
- Email notifications
- PDF report generation
- Analytics dashboard
- Advanced filtering
- Leave planning calendar view
- Bulk leave operations
- Drag-and-drop calendar
- Mobile app (React Native)
- Multi-language support (i18n)
- Dark mode
- Two-factor authentication

---

## 🏗️ Architecture Diagram

```
┌─────────────────────────────────────────────┐
│            USER INTERFACE (UI)              │
│  (Components, Pages, Templates, Styling)    │
└──────────────────┬──────────────────────────┘
                   │
┌──────────────────▼──────────────────────────┐
│          BUSINESS LOGIC LAYER               │
│  (Services, Guards, Interceptors)           │
└──────────────────┬──────────────────────────┘
                   │
┌──────────────────▼──────────────────────────┐
│          HTTP CLIENT LAYER                  │
│  (Angular HttpClient, Interceptors)         │
└──────────────────┬──────────────────────────┘
                   │
┌──────────────────▼──────────────────────────┐
│          BACKEND API                        │
│  (Spring Boot, Node.js, etc.)               │
└──────────────────┬──────────────────────────┘
                   │
┌──────────────────▼──────────────────────────┐
│          DATABASE                           │
│  (MySQL, PostgreSQL, MongoDB)               │
└─────────────────────────────────────────────┘
```

---

## 🎓 Learning Resources

This project teaches:
- Angular fundamentals
- TypeScript advanced concepts
- RxJS observables
- HTTP client usage
- Reactive forms
- Route guards
- Angular services
- Component communication
- Tailwind CSS
- Testing with Jasmine/Karma

---

**The Leave Management System is production-ready and fully documented! 🚀**
