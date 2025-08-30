import express, { json } from 'express';
import Authrouter from './routes/Authroutes.js';
import cors from 'cors';
import { dbConnect } from './config/db.js';

const app = express();
const port = 8000;


app.use(json());


const corsSystem = {
  credentials: true,
  origin: "http://localhost:3000",
  methods: ["POST", "PUT", "GET", "DELETE"]
};


app.use(cors(corsSystem));
app.use("/api/auth", Authrouter);
app.use("/uploads", express.static("uploads"));

dbConnect().then(() => {
    app.listen(port, () => {
        console.log(`Server running at http://localhost:${port}`);
      });
})


