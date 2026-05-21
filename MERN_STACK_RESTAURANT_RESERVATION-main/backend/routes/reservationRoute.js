import express from "express";
import sendReservation from "../controller/reservation.js";  // ✅ correct path

const router = express.Router();

router.post("/send", sendReservation);  // ✅

export default router;