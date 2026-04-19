import express from "express";
import {getAllVulns, getSeverityRecords, getSeverityTrends } from "../controllers/vuln.controller.js";

const Vulnrouter = express.Router();

// GET all
Vulnrouter.get("/vulnerability", getSeverityRecords);
Vulnrouter.get("/Severity/records", getAllVulns);
Vulnrouter.get("/Severity/trends", getSeverityTrends);



export default Vulnrouter;