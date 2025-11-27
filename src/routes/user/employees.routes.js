import express from "express";
import {
  createEmployeeController,
  getAllEmployeesController,
  updateEmployeeController,
  deleteEmployeeController,
  getEmployeeProfile,
} from "../../controller/user/employees.controller.js";
import { getAdminStats } from "../../controller/user/stats.controller.js";

const router = express.Router();

//stats
router.get("/stats", getAdminStats);

router.post("/", createEmployeeController);
router.get("/", getAllEmployeesController);
router.get("/:hrmsNo", getEmployeeProfile);
router.put("/:id", updateEmployeeController);
router.delete("/:id", deleteEmployeeController);



export default router;
