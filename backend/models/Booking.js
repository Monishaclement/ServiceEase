import mongoose from "mongoose";

const bookingSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  service: { type: mongoose.Schema.Types.ObjectId, ref: "Service", required: true },
  bookingDate: { type: Date, required: true },
  bookingTime: { type: String, required: true },
  address: { type: String, required: true },
  specialInstructions: { type: String, default: "" },
  status: {
    type: String,
    enum: ["Pending", "Confirmed", "Completed", "Cancelled"],
    default: "Pending"
  }
}, { timestamps: true });

export default mongoose.model("Booking", bookingSchema);

