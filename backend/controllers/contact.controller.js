import Contact from "../models/contact.model.js";
import sendEmail from "../utils/sendEmail.js";
import { validationResult } from "express-validator";

export const createContact = async (req, res) => {
  console.log("Request Body:", req.body);
  try {
    const errors = validationResult(req);

    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        errors: errors.array(),
      });
    }

    const { name, email, message } = req.body;

    const contact = await Contact.create({
      name,
      email,
      message,
    });

    console.log("Saving to MongoDB...");
    const contact = await Contact.create({
      name,
      email,
      message,
    });

    console.log("MongoDB saved.");

    console.log("Sending email...");
    await sendEmail({
      name,
      email,
      message,
    });

    console.log("Email sent.");

    res.status(201).json({
      success: true,
      message: "Message sent successfully!",
      data: contact,
    });
  } catch (error) {
    console.error("Contact Error:", error);

    res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
};
