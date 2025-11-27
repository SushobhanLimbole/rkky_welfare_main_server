import express from "express";
import cors from "cors";
import dotenv from "dotenv";
dotenv.config();

import { checkConnection } from "./src/config/db.config.js";
import employeesRoutes from "./src/routes/user/employees.routes.js";
import authRoutes from "./src/routes/auth/auth.routes.js";
import adminRoutes from "./src/routes/admin/admin.routes.js";
import fundsRoutes from "./src/routes/user/funds.routes.js";

const app = express();
app.use(cors());
app.use(express.json());

checkConnection();

// app.use("/api/employees", welfareRoutes);
// Routes
app.use("/api/employees", employeesRoutes);
app.use("/api/auth", authRoutes);
app.use("/admin", adminRoutes);
//funds routes
app.use("/api/funds", fundsRoutes);


app.get("/", (req, res) => {
  res.send("🚀 Welfare System API Running");
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Server running on ${PORT}`));
