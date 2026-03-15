# Project Structure & File Descriptions

## 📁 Directory Tree

```
LeaveManagement/
├── src/
│   ├── app/
│   │   ├── core/
│   │   │   ├── guards/
│   │   │   │   ├── auth.guard.ts              ✅ Authentication guard
│   │   │   │   └── manager.guard.ts           ✅ Manager-only access
│   │   │   │
│   │   │   ├── interceptors/
│   │   │   │   ├── logging.interceptor.ts     ✅ HTTP request logging
│   │   │   │   └── error.interceptor.ts       ✅ Global error handling
│   │   │   │
│   │   │   ├── services/
│   │   │   │   ├── auth.service.ts            ✅ Authentication & auth
│   │   │   │   ├── leave.service.ts           ✅ Leave operations
│   │   │   │   ├── holiday.service.ts         ✅ Holiday management
│   │   │   │   └── logger.service.ts          ✅ Logging
│   │   │   │
│   │   │   └── models/
│   │   │       ├── user.model.ts              ✅ User DTOs
│   │   │       ├── leave.model.ts             ✅ Leave DTOs
│   │   │       └── holiday.model.ts           ✅ Holiday DTOs
│   │   │
│   │   ├── shared/
│   │   │   └── navbar/
│   │   │       ├── navbar.component.ts        ✅ Navigation
│   │   │       ├── navbar.component.html      ✅ Navigation template
│   │   │       ├── navbar.component.css       ✅ Navigation styles
│   │   │       └── navbar.component.spec.ts   ✅ Navigation tests
│   │   │
│   │   ├── pages/
│   │   │   ├── home/
│   │   │   │   ├── home.component.ts          ✅ Landing page
│   │   │   │   ├── home.component.html        ✅ Features & info
│   │   │   │   ├── home.component.css         ✅ Styling
│   │   │   │   └── home.component.spec.ts     ✅ Tests
│   │   │   │
│   │   │   ├── login/
│   │   │   │   ├── login.component.ts         ✅ Manager login
│   │   │   │   ├── login.component.html       ✅ Login form
│   │   │   │   ├── login.component.css        ✅ Login styles
│   │   │   │   └── login.component.spec.ts    ✅ Login tests
│   │   │   │
│   │   │   ├── signup/
│   │   │   │   ├── signup.component.ts        ✅ Employee registration
│   │   │   │   ├── signup.component.html      ✅ Signup form
│   │   │   │   ├── signup.component.css       ✅ Signup styles
│   │   │   │   └── signup.component.spec.ts   ✅ Signup tests
│   │   │   │
│   │   │   ├── dashboard/
│   │   │   │   ├── dashboard.component.ts     ✅ User dashboard
│   │   │   │   ├── dashboard.component.html   ✅ Dashboard layout
│   │   │   │   ├── dashboard.component.css    ✅ Dashboard styles
│   │   │   │   └── dashboard.component.spec.ts ✅ Dashboard tests
│   │   │   │
│   │   │   ├── apply-leave/
│   │   │   │   ├── apply-leave.component.ts   ✅ Leave application
│   │   │   │   ├── apply-leave.component.html ✅ Application form
│   │   │   │   ├── apply-leave.component.css  ✅ Form styles
│   │   │   │   └── apply-leave.component.spec.ts ✅ Form tests
│   │   │   │
│   │   │   ├── leave-balance/
│   │   │   │   ├── leave-balance.component.ts ✅ Balance view
│   │   │   │   ├── leave-balance.component.html ✅ Balance template
│   │   │   │   ├── leave-balance.component.css ✅ Balance styles
│   │   │   │   └── leave-balance.component.spec.ts ✅ Balance tests
│   │   │   │
│   │   │   ├── manager-approval/
│   │   │   │   ├── manager-approval.component.ts ✅ Approval page
│   │   │   │   ├── manager-approval.component.html ✅ Approval UI
│   │   │   │   ├── manager-approval.component.css ✅ Approval styles
│   │   │   │   └── manager-approval.component.spec.ts ✅ Approval tests
│   │   │   │
│   │   │   └── holiday-calendar/
│   │   │       ├── holiday-calendar.component.ts ✅ Calendar view
│   │   │       ├── holiday-calendar.component.html ✅ Calendar UI
│   │   │       ├── holiday-calendar.component.css ✅ Calendar styles
│   │   │       └── holiday-calendar.component.spec.ts ✅ Calendar tests
│   │   │
│   │   ├── app.module.ts                      ✅ Main module
│   │   ├── app-routing.module.ts              ✅ Route definitions
│   │   ├── app.component.ts                   ✅ Root component
│   │   ├── app.component.html                 ✅ Root template
│   │   └── app.component.css                  ✅ Root styles
│   │
│   ├── environments/
│   │   ├── environment.ts                     ✅ Dev config
│   │   └── environment.prod.ts                ✅ Prod config
│   │
│   ├── styles.css                             ✅ Global styles (Tailwind)
│   ├── index.html                             ✅ HTML entry point
│   ├── main.ts                                ✅ App bootstrap
│   └── favicon.ico
│
├── Configuration Files
│   ├── angular.json                           ✅ Angular CLI config
│   ├── tsconfig.json                          ✅ TypeScript config
│   ├── tsconfig.app.json                      ✅ App-specific TS config
│   ├── tsconfig.spec.json                     ✅ Test-specific TS config
│   ├── tailwind.config.js                     ✅ Tailwind setup
│   ├── karma.conf.js                          ✅ Test runner config
│   └── package.json                           ✅ Dependencies
│
├── Documentation
│   ├── README.md                              ✅ Main documentation
│   ├── SETUP.md                               ✅ Installation guide
│   ├── FEATURES.md                            ✅ Feature documentation
│   └── STRUCTURE.md                           ℹ️ This file
│
└── Other
    ├── .gitignore                             ✅ Git ignore rules
    └── tsconfig.json                          ✅ Root TS config
```

## 📄 File Descriptions

### Core Module Files

#### Guards
- **auth.guard.ts**: Protects routes requiring authentication
  - Checks if user is logged in
  - Redirects to login if not authenticated
  - Stores return URL for redirect after login

- **manager.guard.ts**: Restricts access to manager routes
  - Checks if user has MANAGER role
  - Redirects to dashboard if insufficient permissions

#### Interceptors
- **logging.interceptor.ts**: Logs all HTTP requests
  - Records request method and URL
  - Tracks response time
  - Logs errors with duration

- **error.interceptor.ts**: Global error handling
  - Handles 401 (unauthorized) → logout
  - Handles 403 (forbidden) → redirect
  - Provides user-friendly error messages
  - Logs all errors

#### Services
- **auth.service.ts**: Authentication & authorization
  - Login/signup methods
  - Token management
  - User state tracking
  - Role checking (isManager, isEmployee)
  - Local storage management

- **leave.service.ts**: Leave CRUD operations
  - Apply for leave
  - Fetch employee leaves
  - Get leave balance
  - View pending leaves (manager)
  - Approve/reject leaves
  - Cancel leaves

- **holiday.service.ts**: Holiday management
  - Fetch holidays by year/month
  - Check if date is holiday
  - Check if date is weekend
  - Holiday caching

- **logger.service.ts**: Application logging
  - Log levels: DEBUG, INFO, WARN, ERROR
  - Timestamps on all logs
  - Configurable log levels
  - Console output

#### Models
- **user.model.ts**: User-related DTOs
  - User interface
  - UserLoginRequest
  - UserSignupRequest
  - AuthResponse
  - UserRole enum

- **leave.model.ts**: Leave-related DTOs
  - Leave interface
  - LeaveBalance interface
  - LeaveType enum (SICK, CASUAL, etc.)
  - LeaveStatus enum (PENDING, APPROVED, etc.)
  - Leave request/approval DTOs

- **holiday.model.ts**: Holiday-related DTOs
  - Holiday interface
  - HolidayType enum

### Shared Components

- **navbar.component.ts**: Main navigation component
  - Shows different menus based on user role
  - Links to all major sections
  - User profile menu
  - Logout functionality
  - Mobile responsive with hamburger menu

- **navbar.component.html**: Navigation template
  - Logo and branding
  - Link navigation
  - User menu
  - Mobile hamburger menu
  - Role-based menu items

- **navbar.component.css**: Navigation styling
  - Basic responsive styles
  - Hover effects

- **navbar.component.spec.ts**: Navigation tests
  - Component creation tests
  - Menu toggle tests
  - Navigation tests

### Page Components

#### Home Page
- **home.component.ts**: Landing page logic
  - Check if user is authenticated
  - Show appropriate CTAs

- **home.component.html**: Landing page template
  - Hero section
  - Feature showcase (6 features)
  - How it works section
  - Manager/Employee flow
  - Footer

- **home.component.css**: Landing page styles
- **home.component.spec.ts**: Landing page tests

#### Login Page
- **login.component.ts**: Manager login logic
  - Form control (email, password)
  - Login submission
  - Error handling
  - Redirect after login
  - Validation

- **login.component.html**: Login form template
  - Email input
  - Password input
  - Submit button
  - Sign up link
  - Demo credentials display

- **login.component.css**: Login form styles
- **login.component.spec.ts**: Login form tests

#### Signup Page
- **signup.component.ts**: Employee registration logic
  - Form control (name, email, password, department)
  - Password matching validation
  - Signup submission
  - Role selection
  - Custom validators

- **signup.component.html**: Signup form template
  - Name field
  - Email field
  - Department selector
  - Password fields
  - Confirm password
  - Terms checkbox

- **signup.component.css**: Signup form styles
- **signup.component.spec.ts**: Signup form tests

#### Dashboard
- **dashboard.component.ts**: User dashboard logic
  - Load user leaves
  - Load leave balance
  - Calculate leave statistics
  - Display recent requests

- **dashboard.component.html**: Dashboard template
  - Stats cards (leave balance, pending, approved, rejected)
  - Quick action buttons
  - Recent leaves table
  - Loading states
  - No data messages

- **dashboard.component.css**: Dashboard styles
- **dashboard.component.spec.ts**: Dashboard tests

#### Apply Leave
- **apply-leave.component.ts**: Leave application logic
  - Form control (type, dates, reason)
  - Working days calculation
  - Submit application
  - Navigation after submit

- **apply-leave.component.html**: Application form template
  - Leave type selector
  - Date inputs
  - Working days display
  - Reason textarea
  - Submit/Cancel buttons
  - Tips section

- **apply-leave.component.css**: Form styles
- **apply-leave.component.spec.ts**: Form tests

#### Leave Balance
- **leave-balance.component.ts**: Balance display logic
  - Load balance data
  - Calculate usage
  - Compute percentages

- **leave-balance.component.html**: Balance template
  - Leave type cards (Sick, Casual, Earned)
  - Progress bars
  - Summary statistics
  - Important notes
  - Apply leave button

- **leave-balance.component.css**: Balance styles
- **leave-balance.component.spec.ts**: Balance tests

#### Manager Approval
- **manager-approval.component.ts**: Approval logic
  - Load pending leaves
  - Select leave for review
  - Approve/reject with reasons
  - Error handling

- **manager-approval.component.html**: Approval template
  - Pending leaves list
  - Leave detail panel
  - Approve/reject buttons
  - Rejection reason form
  - No selection message

- **manager-approval.component.css**: Approval styles
- **manager-approval.component.spec.ts**: Approval tests

#### Holiday Calendar
- **holiday-calendar.component.ts**: Calendar logic
  - Load holidays by month
  - Generate calendar grid
  - Navigation between months
  - Holiday detection
  - Weekend detection

- **holiday-calendar.component.html**: Calendar template
  - Month/year header
  - Previous/next buttons
  - Calendar grid (7 columns)
  - Holiday list
  - Legend
  - Important information

- **holiday-calendar.component.css**: Calendar styles
- **holiday-calendar.component.spec.ts**: Calendar tests

### Root Components

- **app.module.ts**: Main Angular module
  - Declares all components
  - Imports modules (HttpClient, Forms, Routing)
  - Configures interceptors
  - Bootstraps AppComponent

- **app-routing.module.ts**: Route configuration
  - All route definitions
  - Route guards
  - Lazy loading setup
  - Wildcard route

- **app.component.ts**: Root component
  - Title property
  - Renders navbar and router-outlet

- **app.component.html**: Root template
  - Navbar component
  - Router outlet
  - Main content area

- **app.component.css**: Root styles

### Environment Configuration

- **environment.ts**: Development configuration
  - `apiUrl: 'http://localhost:8080/api'`
  - Used for `ng serve`

- **environment.prod.ts**: Production configuration
  - `apiUrl: 'https://api.leavemanagement.com/api'`
  - Used for `ng build --configuration production`

### Global Styles

- **styles.css**: Global application styles
  - Tailwind CSS imports
  - Root CSS variables
  - Custom utility classes (btn, card, input, etc.)
  - Global animations
  - Scrollbar styling

### Configuration Files

- **tsconfig.json**: Root TypeScript configuration
  - Strict mode enabled
  - Path aliases (@core, @shared, @pages)
  - Strict Angular compiler options

- **tsconfig.app.json**: App-specific TS config
  - Extends root tsconfig
  - App output directory

- **tsconfig.spec.json**: Test-specific TS config
  - Extends root tsconfig
  - Jasmine types

- **angular.json**: Angular CLI configuration
  - Build configuration
  - Serve configuration
  - Test configuration
  - Styles include
  - Assets configuration
  - Budget limits

- **tailwind.config.js**: Tailwind CSS configuration
  - Content paths
  - Theme extensions
  - Custom colors
  - Plugins

- **karma.conf.js**: Test runner configuration
  - Chrome browser
  - Jasmine framework
  - Coverage reports
  - Watch mode

- **package.json**: Project dependencies
  - Angular packages
  - RxJS
  - Tailwind CSS
  - TypeScript
  - Testing frameworks
  - Scripts: start, build, test, format

### Documentation Files

- **README.md**: Main project documentation
  - Features overview
  - Project structure
  - Installation steps
  - API integration
  - Technology stack
  - Building for production

- **SETUP.md**: Detailed setup guide
  - Prerequisites
  - Step-by-step installation
  - Configuration instructions
  - Available commands
  - Troubleshooting

- **FEATURES.md**: Complete feature documentation
  - Feature descriptions
  - Data flow diagrams
  - Service documentation
  - Security features
  - Performance optimizations

- **STRUCTURE.md**: This file
  - File-by-file descriptions
  - Directory tree
  - Purpose of each file

### Other Files

- **.gitignore**: Git ignore rules
  - Node modules
  - Build outputs
  - IDE files
  - Environment files
  - OS files

- **index.html**: HTML entry point
  - Meta tags
  - Font imports
  - Root element
  - No-JS fallback

- **main.ts**: Application bootstrap
  - Platform bootstrap
  - Module bootstrap
  - Error handling

## 🔄 Component Communication Flow

```
AppModule
    ↓
AppComponent (Root)
    ├── NavbarComponent (Shared)
    │   └── AuthService
    │
    └── RouterOutlet (Dynamic)
        ├── HomeComponent (Public)
        ├── LoginComponent (Public)
        ├── SignupComponent (Public)
        ├── DashboardComponent (Protected)
        │   ├── LeaveService
        │   └── AuthService
        │
        ├── ApplyLeaveComponent (Protected)
        │   ├── LeaveService
        │   ├── AuthService
        │   └── HolidayService
        │
        ├── LeaveBalanceComponent (Protected)
        │   └── LeaveService
        │
        ├── ManagerApprovalComponent (Protected + ManagerGuard)
        │   └── LeaveService
        │
        └── HolidayCalendarComponent (Protected)
            └── HolidayService
```

## 📊 Service Dependencies

```
AuthService
    ├── HttpClient
    ├── LoggerService
    └── localStorage

LeaveService
    ├── HttpClient
    └── LoggerService

HolidayService
    ├── HttpClient
    ├── LoggerService
    └── BehaviorSubject (caching)

LoggerService
    └── console
```

---

**Total Files Created: 60+**
- **Components**: 10 (with templates, styles, tests)
- **Services**: 4
- **Guards**: 2
- **Interceptors**: 2
- **Models**: 3
- **Modules**: 2
- **Configuration**: 8
- **Documentation**: 4
- **Styles**: 1 (global)
- **Other**: 15+

All files follow Angular best practices and are production-ready! 🚀
