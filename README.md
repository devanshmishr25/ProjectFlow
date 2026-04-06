# ProjectFlow

ProjectFlow is a modern, responsive, and robust full-stack project management application. With an intuitive GUI featuring progress trackers, visual workflow badges, and premium styling, ProjectFlow is built to make managing tasks and projects effortless.

🚀 **Live Deployment**: [https://project-flow-gold.vercel.app/](https://project-flow-gold.vercel.app/)

### Features
- **Secure Authentication**: Encrypted sign-ups and secure JWT-based logins.
- **Premium UI Experience**: Beautifully styled glass-morphism dashboards, gradient progress visualizers, and polished responsive form validation.
- **Advanced State Management**: Powered by React & Redux.
- **Data Persistence**: Backed by a high-performance Express server and MongoDB NoSQL database.
- **Progress Tracking**: Track tasks with precise progress (0-100%) and categorizable workflows (To Do, In Progress, Review, Completed).

## Tech Stack
- Frontend: ReactJS, Tailwind CSS, Axios, Redux
- Backend: Node.js, Express.js, Mongoose, JWT

## Installation and Setup

1. **Install Dependencies**
   ```sh
   npm run install-all
   ```

2. **Environment Variables**
   Add a `.env` file to the inside of the `backend` folder containing:
   - `MONGODB_URL = your-mongodb-url`
   - `ACCESS_TOKEN_SECRET = your-jwt-secret`

3. **Start the Application**
   ```sh
   npm run dev
   ```

4. Go to `http://localhost:3000`

## Author
[Devansh Mishra](https://www.linkedin.com/in/devanshmishr25/)
