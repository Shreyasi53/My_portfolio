import Contact from "../models/contact.model.js";
import sendEmail from "../utils/sendEmail.js";
import { validationResult } from "express-validator";

export const createContact = async (req, res) => {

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

    try {
      await sendEmail({
        name,
        email,
        message,
      });

      console.log("Email sent successfully.");
    } catch (emailError) {
      console.error("Email failed:", emailError);
      // Don't stop the request if email fails.
    }

    return res.status(201).json({
      success: true,
      message: "Message received successfully.",
      data: contact,
    });
  } catch (error) {
    console.error("Controller Error:", error);

    return res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
};