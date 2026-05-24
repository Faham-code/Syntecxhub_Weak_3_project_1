import express from 'express';
import mongoose from 'mongoose';
import userRoutes from "./Routes/user.js";
import notesRoutes from "./Routes/notes.js";
import dotenv from "dotenv";

dotenv.config();

const app = express();
app.use(express.json());


app.use("/users", userRoutes);
app.use("/notes", notesRoutes);

app.get('/', (req, res) => {
  res.send('Hello World!');
});

// Connect to MongoDB

const start = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log(`Connected to MongoDB ${process.env.MONGO_URI}`);
    app.listen(8000, () => {
      console.log("Server is running on port 8000");
    });
  } catch (error) {
    console.error("Error connecting to MongoDB:", error);
  }
}

start();