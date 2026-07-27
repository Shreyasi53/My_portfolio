import Contact from "../models/contact.model.js";
import sendEmail from "../utils/sendEmail.js";
import { validationResult } from "express-validator";

export const createContact = async (req, res) => {
  console.log("========== NEW REQUEST ==========");
  console.log(req.body);

  try {
    const errors = validationResult(req);

    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        errors: errors.array(),
      });
    }

    const { name, email, message } = req.body;

    console.log("Saving to MongoDB...");

    const contact = await Contact.create({
      name,
      email,
      message,
    });

    console.log("MongoDB saved.");

    try {
      console.log("Sending email...");

      await sendEmail({
        name,
        email,
        message,
      });

      console.log("Email sent successfully.");
    } catch (emailError) {
      console.error("Email failed:");
      console.error(emailError.message);

      // We don't stop the request if email fails.
    }

    return res.status(201).json({
      success: true,
      message: "Message received successfully.",
      data: contact,
    });
  } catch (error) {
    console.error("Controller Error:");
    console.error(error);

    return res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
};