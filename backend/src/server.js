import express from "express";
import subjectRouter from "./routes/subject.routes.js";

const app = express();
const PORT = 8000;

app.use(express.json());

app.use(cors({
  origin: process.env.FRONTEND_URL,
  methods: ['GET', 'POST', 'PUT', 'DELETE'],
  credential: true
}));

app.get("/", (req, res) => {
  res.send("Backend Server in running");
});

app.use('/api/subjects', subjectRouter)

app.listen(PORT, () => {
  console.log(`Server is running on Port : http://localhost:${PORT}`);
});