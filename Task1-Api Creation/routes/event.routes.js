import express from "express";
import {
  createEvent,
  deleteEvent,
  getEvent,
  getEvents,
  updateEvent,
} from "../controllers/event.controller.js";
import upload from "../config/multer.js";

const router = express.Router();

router.post("/events", upload.single("eventImg"), createEvent);
router.get("/events", getEvents);
router.get("/events/:id", getEvent);
router.put("/events/:id", upload.single("eventImg"), updateEvent);
router.delete("/events/:id", deleteEvent);

export default router;
