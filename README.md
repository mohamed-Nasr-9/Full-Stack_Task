# PromptCraft - Website Idea Enhancer

A full-stack web application that transforms rough website ideas into detailed, structured prompts. Built with Laravel and React.

## 🎯 What It Does

Users input a simple website idea, and the system analyzes it to generate a comprehensive, actionable prompt including:
- Project overview
- Core features
- Target audience
- Technical requirements
- Design direction
- Additional considerations

## 🛠️ Tech Stack

- **Backend**: Laravel 12 (PHP)
- **Frontend**: React with TypeScript
- **Styling**: Tailwind CSS
- **Build Tool**: Vite
- **Framework**: Inertia.js

## 📋 Prerequisites

Before running this project, make sure you have:

- PHP 8.2 or higher
- Composer
- Node.js 18+ and npm
- A database (MySQL/PostgreSQL/SQLite)

## 🚀 Installation

1. **Clone the repository** (or navigate to project directory)
```bash
cd d:\work\Full-Stack_Task
```

2. **Install PHP dependencies**
```bash
composer install
```

3. **Install Node.js dependencies**
```bash
npm install
```

4. **Set up environment file**
```bash
cp .env.example .env
```

5. **Generate application key**
```bash
php artisan key:generate
```

6. **Configure database**
   - Open `.env` file
   - Set your database credentials:
   ```
   DB_CONNECTION=mysql
   DB_HOST=127.0.0.1
   DB_PORT=3306
   DB_DATABASE=your_database_name
   DB_USERNAME=your_username
   DB_PASSWORD=your_password
   ```

7. **Run migrations**
```bash
php artisan migrate
```

## 🏃 Running the Application

You need to run **TWO** terminals simultaneously:

### Terminal 1: Laravel Server
```bash
php artisan serve
```
This starts the backend server at `http://localhost:8000`

### Terminal 2: Vite Dev Server
```bash
npm run dev
```
This compiles and serves the frontend assets

## 🌐 Access the Application

Once both servers are running, open your browser and navigate to:
```
http://localhost:8000
```

## 📖 How to Use

1. **Visit the homepage** - You'll see the hero section with a large textarea
2. **Enter your website idea** - Type a brief description of what you want to build
   - Example: "A blog for sharing cooking recipes with search and filters"
3. **Click "Improve My Idea"** - The system processes your input
4. **View the enhanced prompt** - Get a detailed, structured version of your idea
5. **Copy the result** - Use the copy button to save it for your project

## 🎨 Features

- **Smart Analysis**: Automatically detects website type, features, and audience
- **Structured Output**: Organizes information into clear sections
- **Responsive Design**: Works on mobile, tablet, and desktop
- **Dark Mode**: Supports system dark mode preference
- **Real-time Feedback**: Loading states and error handling
- **One-click Copy**: Easy copying of improved prompts

## 📁 Project Structure

```
├── app/
│   └── Http/
│       └── Controllers/
│           └── PromptImprovementController.php  # Backend logic
├── resources/
│   └── js/
│       ├── components/
│       │   └── hero-section.tsx                  # Main UI component
│       └── pages/
│           └── welcome.tsx                       # Landing page
├── routes/
│   └── web.php                                   # API routes
└── README.md
```

## 🔧 Troubleshooting

### Port Already in Use
If port 8000 or 5173 is already in use:
```bash
# For Laravel (use different port)
php artisan serve --port=8001

# Vite will automatically try another port
```

### Vite Build Errors
Clear cache and rebuild:
```bash
npm run build
```

### Database Connection Issues
- Verify database credentials in `.env`
- Ensure database server is running
- Run migrations again: `php artisan migrate:fresh`

### CSRF Token Errors
Clear application cache:
```bash
php artisan cache:clear
php artisan config:clear
```

## 🚢 Production Build

To build for production:

1. **Build frontend assets**
```bash
npm run build
```

2. **Optimize Laravel**
```bash
php artisan config:cache
php artisan route:cache
php artisan view:cache
```

3. **Set environment to production** in `.env`:
```
APP_ENV=production
APP_DEBUG=false
```

## 📝 API Endpoint

**POST** `/api/improve-prompt`

**Request Body:**
```json
{
  "idea": "Your website idea here"
}
```

**Response:**
```json
{
  "original": "Your original idea",
  "improved": "Enhanced, structured prompt"
}
```

## 👨‍💻 Development

- Frontend changes are hot-reloaded by Vite
- Backend changes require server restart or use `php artisan serve --watch`
- Database changes require new migrations: `php artisan make:migration`

## 📄 License

This project is open-source and available for educational purposes.

---

**Need Help?** Check the troubleshooting section or review Laravel and React documentation.
