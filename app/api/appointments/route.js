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

export async function PUT(request) {
  try {
    await connectDb();
    const body = await request.json();

    const {
      title,
      shipment_Ids,
      aptmt_Id, // This is the ID used for finding the document, keep it separate
      aptmt_date,
      skus,
      notes,
      status,
      FC,
    } = body;

    // Check if the identifier (aptmt_Id) is present
    if (!aptmt_Id) {
        return NextResponse.json({ error: "Missing required identifier: aptmt_Id" }, { status: 400 });
    }

    // 1. Construct the update object with only present fields
    const updateFields = {};

    if (title !== undefined) updateFields.title = title;
    if (shipment_Ids !== undefined) updateFields.shipment_Ids = shipment_Ids;
    // Special handling for aptmt_date to convert it to Date object
    if (aptmt_date !== undefined) updateFields.aptmt_date = new Date(aptmt_date);
    if (skus !== undefined) updateFields.skus = skus;
    if (notes !== undefined) updateFields.notes = notes;
    if (status !== undefined) updateFields.status = status;
    if (FC !== undefined) updateFields.FC = FC;

    // 2. Check if there are any fields to update
    if (Object.keys(updateFields).length === 0) {
        return NextResponse.json({ message: "No fields provided for update" }, { status: 200 });
    }

    // 3. Perform the update
    const find_aptmt = await Appointment.findOneAndUpdate(
      { aptmt_Id: aptmt_Id }, // Query filter
      updateFields,         // Update object with only provided fields
      { new: true }         // Options: return the modified document
    );

    if (!find_aptmt) {
      return NextResponse.json(
        { error: "Appointment not found" },
        { status: 404 }
      );
    }

    return NextResponse.json({ message: "Appointment updated successfully", updatedAppointment: find_aptmt }, { status: 200 });

  } catch (error) {
    console.error("Error updating appointment:", error);
    // Be more specific if it's a JSON parsing error
    if (error instanceof SyntaxError) {
        return NextResponse.json({ error: "Invalid JSON format in request body" }, { status: 400 });
    }
    return NextResponse.json({ error: "Error in Server" }, { status: 500 });
  }
}

// export async function PUT(request) {
//   try {
//     await connectDb();
//     // const {title, shipment_Ids, aptmt_Id, aptmt_date, skus, notes, status, FC} = await request.json()
//     const body = await request.json();

//     const {
//       title,
//       shipment_Ids,
//       aptmt_Id,
//       aptmt_date,
//       skus,
//       notes,
//       status,
//       FC,
//     } = body;

//     const find_aptmt = await Appointment.findOneAndUpdate({
//       aptmt_Id: aptmt_Id
//     }, {
//       title, 
//       shipment_Ids,
//       aptmt_date: new Date(aptmt_date),
//       skus,
//       notes,
//       status,
//       FC
//     }, {new: true})

//     if(!find_aptmt) {
//       return NextResponse.json({
//         error: "Appointment not found",
//       }, {status: 404})
//     }

//     return NextResponse.json({message: "Appointment updated successfully"}, {status: 200})

//   } catch (error) {
//     console.error("Error updating appointment:", error);
//     return NextResponse.json({ error: "Error in Server" }, { status: 500 });
//   }
// }


