import express from "express";
import cors from "cors";

const port = 4000;
const app = express();

app.use(express.json());
app.use(cors({ origin: ["http://localhost:5174", "http://localhost:5173", "http://localhost:3000"] }));

//API route
app.get("/api/message", (req, res) => {
  res.json({ message: "Hello from chaicode server" });
});

app.listen(port, () => {
  console.log(`Server running at port ${port}..`);
});
