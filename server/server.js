import dotenv from "dotenv";
// Force dotenv to load from the server folder
dotenv.config({ path: "./server/.env" });

console.log("Loaded MONGO_URI:", process.env.MONGO_URI);

import app from "./app.js";
import connectDB from "./config/db.js";

connectDB();

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
