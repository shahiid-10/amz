import Appointment from "@/models/Appointment";
import { connectDb } from "@/lib/db";
import { NextResponse } from "next/server";

export async function PATCH(request, { params }) {
  try {
    await connectDb();
    const { id } = params;
    const updateData = await request.json();
    
    const updatedAppointment = await Appointment.findByIdAndUpdate(id, updateData, { new: true });

    if (!updatedAppointment) {
      return NextResponse.json({ error: "Appointment not found." }, { status: 404 });
    }

    return NextResponse.json(updatedAppointment, { status: 200 });
  } catch (error) {
    console.error("Error updating appointment:", error);
    return NextResponse.json({ error: "Error in Server" }, { status: 500 });
  }
}
