import express from "express";
import cors from "cors";

import subjectRouter from "./routes/subject.routes.js";
import departmentRouter from "./routes/department.routes.js";
import classRouter from './routes/class.routes.js';
import userRouter from './routes/user.routes.js';

const app = express();
const PORT = 8000;

app.use(express.json());

app.use(cors({
  origin: process.env.FRONTEND_URL,
  methods: ['GET', 'POST', 'PUT', 'DELETE'],
  credentials: true
}));

app.get("/", (req, res) => {
  res.send("Backend Server in running");
});

app.use('/api/subjects', subjectRouter);
app.use('/api/departments', departmentRouter);
app.use('/api/classes', classRouter);
app.use('/api/users', userRouter);


app.listen(PORT, () => {
  console.log(`Server is running on Port : http://localhost:${PORT}`);
});