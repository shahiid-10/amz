import Appointment from "@/models/Appointment";
import { connectDb } from "@/lib/db";
import { NextResponse } from "next/server";

export async function DELETE(request, { params }) {
  try {
    await connectDb();
    const { id } = params;
    
    const deletedAppointment = await Appointment.findOneAndDelete(
      {aptmt_Id: id}
    )

    if (!deletedAppointment) {
      return NextResponse.json({ error: "Appointment not found." }, { status: 404 });
    }

    // Return a success message or confirmation
    return NextResponse.json({ message: "Appointment deleted successfully" }, { status: 200 });

  } catch (error) {
    console.error("Error deleting appointment:", error);
    return NextResponse.json({ error: "Error in Server" }, { status: 500 });
  }
}
