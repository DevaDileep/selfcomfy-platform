import http from 'http';
import app from './app';
import connectDB from './config/db';
import dotenv from 'dotenv';
import { Server } from 'socket.io';
import subjectRoutes from './routes/subjectRoutes';
import quizRoutes from './routes/quizRoutes';

dotenv.config();

const PORT = Number(process.env.PORT) || 5000;

app.use('/api/subjects', subjectRoutes);
app.use('/api/quizzes', quizRoutes);

const server = http.createServer(app);

const allowedOrigins = (
  process.env.CLIENT_ORIGIN ??
  'http://localhost:5173,http://127.0.0.1:5173'
)
  .split(',')
  .map((origin) => origin.trim())
  .filter(Boolean);

const io = new Server(server, {
  cors: {
    origin: allowedOrigins,
    methods: ['GET', 'POST'],
    credentials: true,
  },
});

io.on('connection', (socket) => {
  console.log('A user connected:', socket.id);
  socket.on('disconnect', () => {
    console.log('User disconnected:', socket.id);
  });
});

async function startServer(): Promise<void> {
  try {
    await connectDB();

    // Vercel serves the exported Express app as a serverless function.
    // Render and local environments need a listening HTTP server.
    if (!process.env.VERCEL) {
      server.listen(PORT, () => {
        console.log(`SelfComfy API running on port ${PORT}`);
      });
    }
  } catch (error) {
    console.error('Unable to start the API:', error);
    process.exit(1);
  }
}

void startServer();

export default app;
