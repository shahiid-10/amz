import mongoose from "mongoose";

const AppointmentSchema = new mongoose.Schema({
  title: { type: String, required: true }, // e.g. "FBA Shipment"
  shipment_Ids: { type: [String], required: true },
  aptmt_Id: { type: Number, required: true },
  aptmt_date: { type: Date, required: true },
  skus: { type: [String], required: true }, // e.g. ["SKU123", "SKU456"]
  notes: { type: String },
  status: { type: String, enum: ["pending", "completed"], default: "pending" },
  FC: {
    type: String,
    enum: ["BOM5", "BOM7", "BLR8", "BLR7", "CCX1", "PNQ3"],
    required: true,
  },
});

// const Appointment = mongoose.models.Appointment || mongoose.model('Appointment', AppointmentSchema)
export default mongoose.models.Appointment ||
  mongoose.model("Appointment", AppointmentSchema);
