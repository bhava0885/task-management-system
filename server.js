const express = require('express');
const dotenv = require('dotenv');
const connectDB = require('./config/db');
const taskRoutes = require('./routes/taskRoutes');
const { notFound, errorHandler } = require('./middleware/errorMiddleware');

dotenv.config({ quiet: true });

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json()); // read JSON request bodies

app.get('/', (req, res) => {
  res.status(200).json({ success: true, message: 'Task Management API is running' });
});

app.use('/api/tasks', taskRoutes);

// These two must be registered after all routes
app.use(notFound);
app.use(errorHandler);

const startServer = async () => {
  try {
    await connectDB();

    // 0.0.0.0 lets cloud hosts such as Render reach the server
    app.listen(PORT, '0.0.0.0', (error) => {
      if (error) {
        console.error(`Server failed to start: ${error.message}`);
        process.exit(1);
      }
      console.log(`Server running on port ${PORT}`);
    });
  } catch (error) {
    console.error(`Database connection failed: ${error.message}`);
    process.exit(1);
  }
};

startServer();
