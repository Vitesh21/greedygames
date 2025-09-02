# GGTodo - Task Management Dashboard

A modern task management dashboard built with React, TypeScript, and Tailwind CSS. This application helps you organize your tasks, track progress, and boost productivity.

## Features

- User authentication (email/password, Google)
- Task management (CRUD operations)
- Admin dashboard with user management
- Responsive design for all devices
- Dark/light theme support

## Tech Stack

- React 18
- TypeScript
- Tailwind CSS
- Vite
- React Router
- React Query
- Firebase (Authentication)
- React Hook Form
- Date-fns
- React Icons

## Prerequisites

- Node.js 18+ (LTS recommended)
- npm or yarn
- Git

## Getting Started

1. **Clone the repository**
   ```bash
   git clone https://github.com/Vitesh21/greedygames.git
   cd greedygames
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   yarn
   ```

3. **Set up environment variables**
   Create a `.env` file in the root directory and add your Firebase configuration:
   ```
   VITE_FIREBASE_API_KEY=your-api-key
   VITE_FIREBASE_AUTH_DOMAIN=your-project.firebaseapp.com
   VITE_FIREBASE_PROJECT_ID=your-project-id
   VITE_FIREBASE_STORAGE_BUCKET=your-bucket.appspot.com
   VITE_FIREBASE_MESSAGING_SENDER_ID=your-sender-id
   VITE_FIREBASE_APP_ID=your-app-id
   ```

4. **Start the development server**
   ```bash
   npm run dev
   # or
   yarn dev
   ```
   The app will be available at http://localhost:5173

## Docker Support

You can also run the application using Docker:

```bash
# Build the Docker image
docker-compose build

# Start the container
docker-compose up -d

The app will be available at http://localhost:3000
```

## Deployment

### Vercel

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https%3A%2F%2Fgithub.com%2FVitesh21%2Fgreedygames)

### Netlify

[![Deploy to Netlify](https://www.netlify.com/img/deploy/button.svg)](https://app.netlify.com/start/deploy?repository=https://github.com/Vitesh21/greedygames)

## Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.
- Edit files directly within the Codespace and commit and push your changes once you're done.

## What technologies are used for this project?

This project is built with:

- Vite
- TypeScript
- React
- shadcn-ui
- Tailwind CSS
- React Router
- React Query
- Firebase Authentication
- Tailwind CSS

## How can I deploy this project?

This project can be deployed to various platforms. Here are some options:

### Vercel
[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https%3A%2F%2Fgithub.com%2FVitesh21%2Fgreedygames)

### Netlify
[![Deploy to Netlify](https://www.netlify.com/img/deploy/button.svg)](https://app.netlify.com/start/deploy?repository=https://github.com/Vitesh21/greedygames)

### Docker
```bash
docker-compose build
docker-compose up -d
```

## Can I connect a custom domain to my project?

Yes, you can connect a custom domain through your hosting provider's settings. The process varies by platform:

- **Vercel**: Project Settings > Domains
- **Netlify**: Site Settings > Domain Management
- **Other**: Consult your hosting provider's documentation

Read more here: [Setting up a custom domain](https://docs.lovable.dev/tips-tricks/custom-domain#step-by-step-guide)
