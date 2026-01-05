import { ObjectId } from "mongodb";
import APIError from "../config/ApiError.js";
import { getDb } from "../config/connectDb.js";
import { uploadToCloudinary } from "../utils/uploadToCloudinary.js";
import cloudinary from "../config/cloudinary.js";

export const createEvent = async (req, res, next) => {
  try {
    const {
      type,
      uid,
      name,
      tagLine,
      schedule,
      description,
      moderator,
      category,
      sub_category,
      rigor_rank,
      attendees,
    } = req.body;

    // console.log("file", req.file);
    // console.log("req.body", req.body);

    const eventDB = getDb();

    if (
      !type ||
      !uid ||
      !schedule ||
      !description ||
      !category ||
      !sub_category ||
      !req.file
    )
      throw new APIError("Please provide all required fields!", 400);

    const cloudinaryResult = await uploadToCloudinary(req.file.buffer);

    console.log("cloudinaryResult", cloudinaryResult);

    const event = await eventDB.collection("events").insertOne({
      ...req.body,
      eventImage: {
        url: cloudinaryResult.secure_url,
        public_id: cloudinaryResult.public_id,
      },
      createdAt: Date.now(),
    });

    console.log("event", event);

    if (!event) throw new APIError("Failed to create event!", 400);

    res.status(201).json({
      success: true,
      message: "Event created successfully.",
    });
  } catch (error) {
    console.log("error");
    next(error);
  }
};

export const getEvents = async (req, res, next) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;

    const skip = (page - 1) * limit;

    const eventDB = getDb();

    const events = await eventDb
      .collection("events")
      .find({})
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit)
      .toArray();
    console.log("events", events);

    const totalDocs = await eventDb.collection("events").countDocuments();

    res.status(200).json({
      success: true,
      events,
      pagination: {
        page,
        limit,
        totalDocs,
      },
    });
  } catch (error) {
    console.log("error", error);
    next(error);
  }
};

export const getEvent = async (req, res, next) => {
  try {
    const { id } = req.params;
    if (!id) throw new APIError("Please provide event id!", 400);
    const eventDB = getDb();

    const event = await eventDB
      .collection("events")
      .findOne({ _id: new ObjectId(id) });
    console.log("event", event);
    if (!event) throw new APIError("Event not found!", 404);

    res.status(200).json({
      success: true,
      event,
    });
  } catch (error) {
    console.log("error", error.message);
    next(error);
  }
};

export const updateEvent = async (req, res, next) => {
  try {
    const eventDB = getDb();
    const { id } = req.params;
    // const {
    //   type,
    //   name,
    //   tagLine,
    //   description,
    //   moderator,
    //   category,
    //   sub_category,
    //   rigor_rank,
    // } = req.body;

    const event = await eventDB.collection("events").findOne({
      _id: new ObjectId(id),
    });

    if (!event) throw new APIError("Event not found!", 404);

    //if image need to be updated firse we have to delete old image from cloudinary and then upload new one
    if (req.file) {
      await cloudinary.uploader.destroy(event.eventImage.public_id);
      const cloudinaryResult = await uploadToCloudinary(req.file.buffer);

      req.body.eventImage = {
        url: cloudinaryResult.secure_url,
        public_id: cloudinaryResult.public_id,
      };
    }

    console.log("req.body", req.body);

    const updatedEvent = await eventDB.collection("events").updateOne(
      {
        _id: new ObjectId(id),
      },
      {
        $set: req.body,
      }
    );

    if (!updateEvent) throw new APIError("Failed to update event!", 400);

    res.status(200).json({
      success: true,
      message: "Event updated successfully.",
    });
  } catch (error) {
    next(error);
  }
};

export const deleteEvent = async (req, res, next) => {
  try {
    const { id } = req.params;
    if (!id) throw new APIError("Please provide event id!", 400);

    const eventDB = getDb();

    const event = await eventDB.collection("events").findOne({
      _id: new ObjectId(id),
    });

    if (!event) throw new APIError("Event not found!", 404);

    await cloudinary.uploader.destroy(event.eventImage.public_id);
    const deletedEvent = await eventDB
      .collection("events")
      .deleteOne({ _id: new ObjectId(id) });

    if (!deleteEvent) throw new APIError("Failed to delete event!", 400);

    res.status(200).json({
      success: true,
      message: "Event deleted successully.",
      deleteEvent,
    });
  } catch (error) {
    console.log("error", error.message);
    next(error);
  }
};
