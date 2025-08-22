# TaskFlow - Premium Todo Tracker

A modern, full-stack task management application built with Next.js and JavaScript.

## 🚀 Features

### Frontend
- **Modern UI**: Clean, responsive design with Tailwind CSS v4
- **Task Management**: Create, edit, delete, and organize tasks
- **Priority System**: High, medium, and low priority levels
- **Calendar View**: Visual task scheduling and date management
- **Advanced Filtering**: Search, filter by priority, tags, dates, and completion status
- **Dashboard Analytics**: Productivity insights and completion tracking
- **Recurring Tasks**: Daily, weekly, and monthly task repetition
- **Dark/Light Theme**: System-aware theme switching
- **Mobile Responsive**: Optimized for all device sizes

### Backend API
- **RESTful Endpoints**: Full CRUD operations for tasks
- **Analytics API**: Real-time productivity metrics
- **User Management**: Basic authentication and profile management
- **Settings API**: Customizable user preferences
- **Data Validation**: Comprehensive input validation and error handling

## 📁 Project Structure

\`\`\`
taskflow-app/
├── app/
│   ├── api/                 # Backend API routes
│   │   ├── tasks/          # Task CRUD operations
│   │   ├── analytics/      # Dashboard analytics
│   │   ├── auth/           # User authentication
│   │   └── settings/       # User preferences
│   ├── layout.jsx          # Root layout
│   ├── page.jsx            # Main application
│   └── globals.css         # Global styles
├── components/
│   ├── ui/                 # Reusable UI components
│   ├── task-list.jsx       # Task list display
│   ├── add-task-modal.jsx  # Task creation modal
│   ├── calendar-view.jsx   # Calendar interface
│   ├── dashboard-stats.jsx # Analytics dashboard
│   ├── settings-view.jsx   # Settings interface
│   └── search-and-filter.jsx # Advanced filtering
├── lib/
│   ├── api.js              # API client utilities
│   └── utils.js            # Helper functions
└── hooks/                  # Custom React hooks
\`\`\`

## 🛠 Technology Stack

- **Framework**: Next.js 15 (App Router)
- **Language**: JavaScript (ES6+)
- **Styling**: Tailwind CSS v4
- **UI Components**: Radix UI + shadcn/ui
- **Icons**: Lucide React
- **State Management**: React Hooks
- **API**: Next.js API Routes
- **Development**: ESLint, PostCSS

## 🚀 Getting Started

1. **Install Dependencies**
   \`\`\`bash
   npm install
   \`\`\`

2. **Run Development Server**
   \`\`\`bash
   npm run dev
   \`\`\`

3. **Open Application**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 📱 Usage

### Creating Tasks
- Click the "+" button or "Add New Task" to create tasks
- Set priority levels, due dates, and tags
- Configure recurring tasks for repeated activities

### Managing Tasks
- Check off completed tasks
- Filter by priority, date range, or completion status
- Search through task titles, descriptions, and tags
- Delete tasks with the trash icon

### Calendar View
- Switch to calendar view to see tasks by date
- Click on dates to view scheduled tasks
- Visual indicators show task completion status

### Analytics Dashboard
- View productivity metrics and completion rates
- Track daily, weekly, and monthly progress
- Monitor overdue and upcoming tasks

### Settings & Profile
- Customize theme (light/dark/system)
- Configure notifications and reminders
- Set default task priorities and preferences
- Manage profile information

## 🔧 API Endpoints

### Tasks
- `GET /api/tasks` - Retrieve all tasks
- `POST /api/tasks` - Create new task
- `PUT /api/tasks/[id]` - Update task
- `DELETE /api/tasks/[id]` - Delete task

### Analytics
- `GET /api/analytics` - Get productivity metrics

### Authentication
- `GET /api/auth` - Get user profile
- `POST /api/auth` - Create user account

### Settings
- `GET /api/settings` - Get user preferences
- `PUT /api/settings` - Update preferences

## 🎨 Design System

- **Primary Color**: Electric Blue (#0066FF)
- **Typography**: Inter font family
- **Spacing**: Consistent 4px grid system
- **Border Radius**: Rounded corners (12px-20px)
- **Shadows**: Subtle elevation with soft shadows

## 📄 License

This project is created with v0.app and is available for personal and commercial use.
