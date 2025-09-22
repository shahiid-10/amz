import Appointment from "@/models/Appointment";
import { connectDb } from "@/lib/db";
import { NextResponse } from "next/server";

export async function GET() {
  try {
    await connectDb();
    const appointments = await Appointment.find()
    return NextResponse.json(appointments, { status: 200 });
  } catch (error) {
    console.error("Error fetching appointments:", error);
    return NextResponse.json({ error: "Error in Server" }, { status: 500 });
  }
}

export async function POST(request) {
    try {
        await connectDb();
        const {title, shipment_Ids, aptmt_Id, aptmt_date, skus, notes, status, FC} = await request.json()
        const aptmtExits = await Appointment.findOne({aptmt_Id})
        if (aptmtExits) {
            return NextResponse.json({error: "Appointment already exists, Shahid bro"})
        }

        const new_aptmt = new Appointment({
            title,
            shipment_Ids,
            aptmt_Id,
            aptmt_date: new Date(aptmt_date),
            skus,
            notes,
            status,
            FC
        })

        await new_aptmt.save();

        return NextResponse.json({message: "New Appointment Registered!", status: 201})
    } catch (error) {
        return NextResponse.json({error: "Error in Server", status: 500})
    }
}


