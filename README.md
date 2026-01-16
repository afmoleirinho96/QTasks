# QTasks - Beautiful Task Automation

A modern, full-stack task automation application built with Nest.js and React + Vite, featuring an impressive glassmorphic UI with smooth animations.

![QTasks](https://img.shields.io/badge/Status-Active-success)
![License](https://img.shields.io/badge/License-MIT-blue)

## 🌟 Features

- **Beautiful UI/UX**: Glassmorphic design with gradient backgrounds and smooth animations
- **Real-time Statistics**: Track your productivity with live task statistics
- **Advanced Filtering**: Search and filter tasks by status, priority, and keywords
- **Priority Management**: Organize tasks with 4 priority levels (Low, Medium, High, Urgent)
- **Status Tracking**: Monitor task progress (To Do, In Progress, Completed)
- **Tag System**: Categorize tasks with custom tags
- **Due Dates**: Set and track task deadlines
- **Responsive Design**: Works seamlessly on desktop and mobile devices
- **Smooth Animations**: Framer Motion powered transitions and interactions
- **Toast Notifications**: Real-time feedback for all actions

## 🛠️ Tech Stack

### Backend
- **Nest.js** - Progressive Node.js framework
- **TypeScript** - Type-safe development
- **Swagger** - API documentation
- **Class Validator** - DTO validation

### Frontend
- **React 18** - UI library
- **Vite** - Next-generation build tool
- **TypeScript** - Type-safe development
- **Tailwind CSS** - Utility-first CSS framework
- **Framer Motion** - Animation library
- **TanStack Query** - Data fetching and caching
- **Axios** - HTTP client
- **Lucide React** - Beautiful icons
- **React Hot Toast** - Toast notifications
- **date-fns** - Date formatting

## 📦 Installation

### Prerequisites
- Node.js 18+ and npm
- Git

### Setup Instructions

1. **Clone the repository**
```bash
git clone <repository-url>
cd QTasks
```

2. **Install Backend Dependencies**
```bash
cd backend
npm install
```

3. **Install Frontend Dependencies**
```bash
cd ../frontend
npm install
```

## 🚀 Running the Application

### Start Backend Server

```bash
cd backend
npm run start:dev
```

The backend will run on `http://localhost:3001`
API documentation available at `http://localhost:3001/api`

### Start Frontend Development Server

```bash
cd frontend
npm run dev
```

The frontend will run on `http://localhost:5173`

## 📖 API Documentation

Once the backend is running, visit `http://localhost:3001/api` for interactive Swagger API documentation.

### Main Endpoints

- `GET /tasks` - Get all tasks
- `GET /tasks/:id` - Get a specific task
- `POST /tasks` - Create a new task
- `PUT /tasks/:id` - Update a task
- `DELETE /tasks/:id` - Delete a task
- `GET /tasks/statistics` - Get task statistics

## 🎨 UI Features

### Glassmorphic Design
- Beautiful glass-effect cards with backdrop blur
- Gradient backgrounds with smooth transitions
- Responsive and modern interface

### Animations
- Smooth card animations with Framer Motion
- Hover effects and micro-interactions
- Page transitions and loading states

### Color-Coded Priorities
- **Urgent**: Red/Pink gradient
- **High**: Orange/Yellow gradient
- **Medium**: Blue/Cyan gradient
- **Low**: Green/Emerald gradient

### Interactive Elements
- Click to change task status
- Inline editing with modal dialogs
- Real-time search and filtering
- Toast notifications for actions

## 🏗️ Project Structure

```
QTasks/
├── backend/
│   ├── src/
│   │   ├── tasks/
│   │   │   ├── dto/
│   │   │   ├── entities/
│   │   │   ├── tasks.controller.ts
│   │   │   ├── tasks.service.ts
│   │   │   └── tasks.module.ts
│   │   ├── app.module.ts
│   │   └── main.ts
│   ├── package.json
│   └── tsconfig.json
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Header.tsx
│   │   │   ├── TaskCard.tsx
│   │   │   ├── TaskModal.tsx
│   │   │   └── FilterBar.tsx
│   │   ├── hooks/
│   │   │   └── useTasks.ts
│   │   ├── services/
│   │   │   └── api.ts
│   │   ├── types/
│   │   │   └── task.ts
│   │   ├── utils/
│   │   │   └── colors.ts
│   │   ├── App.tsx
│   │   ├── main.tsx
│   │   └── index.css
│   ├── package.json
│   └── vite.config.ts
│
└── README.md
```

## 🧪 Building for Production

### Backend
```bash
cd backend
npm run build
npm run start:prod
```

### Frontend
```bash
cd frontend
npm run build
npm run preview
```

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📝 License

This project is licensed under the MIT License.

## 🎯 Future Enhancements

- [ ] User authentication and authorization
- [ ] Database integration (PostgreSQL/MongoDB)
- [ ] Drag-and-drop task reordering
- [ ] Task categories/projects
- [ ] Collaboration features
- [ ] File attachments
- [ ] Recurring tasks
- [ ] Email notifications
- [ ] Dark/Light theme toggle
- [ ] Export tasks (CSV, PDF)

## 👨‍💻 Author

Built with ❤️ for efficient task management

---

**Enjoy organizing your tasks with style!** ✨