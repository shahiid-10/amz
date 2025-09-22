"use client";
import React from "react";
import axios from "axios";

export default function UpcomingAppointments({ appointments,  onEdit}) {
  const handleDone = async (id) => {
    try {
      const res = await axios.patch(`/api/appointments/${id}`, {
        status: "completed",
      });
      console.log("Appointment marked as done:", res.data);
      // Note: A real-time update would be handled by a parent state change here
    } catch (error) {
      console.error("Failed to mark appointment as done:", error);
    }
  };

  return (
    <div className=" p-8 rounded-xl">
      <h2 className="text-2xl font-semibold text-gray-700 mb-4">
        Upcoming Appointments
      </h2>
      <ul className="space-y-4">
        {appointments.length > 0 ? (
          appointments.map((appt) => (
            <li
              key={appt._id}
              className="bg-gray-50 p-6 rounded-lg shadow-sm border border-gray-200"
            >
              <div className="flex justify-between items-start mb-2">
                <strong className="text-lg font-bold text-gray-800">
                  {appt.title}
                </strong>
                <span className="text-sm text-gray-500">
                  {new Date(appt.aptmt_date).toLocaleDateString()}
                </span>
              </div>
              <div className="text-gray-600 mb-2">
                <span className="font-semibold">Shipment IDs:</span>{" "}
                {appt.shipment_Ids.join(", ")}
              </div>
              <div className="text-gray-600 mb-2">
                <span className="font-semibold">SKUs:</span>{" "}
                {appt.skus.join(", ")}
              </div>
              <div className="text-gray-600">
                <span className="font-semibold">Notes:</span> {appt.notes}
              </div>
              <div className="text-gray-500 text-sm mt-2">
                <span className="font-semibold">Fulfillment Center:</span>{" "}
                {appt.FC}
              </div>
              <div className="flex justify-end gap-2 mt-4">
                <button
                //   onClick={() => onEdit(appt)}
                  className="px-4 py-2 bg-yellow-500 text-white rounded-lg hover:bg-yellow-600 transition-colors"
                >
                  Edit
                </button>
                <button
                  onClick={() => handleDone(appt._id)}
                  className="px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-colors"
                >
                  Done
                </button>
              </div>
            </li>
          ))
        ) : (
          <p className="text-center text-gray-500 py-8">
            No upcoming appointments found.
          </p>
        )}
      </ul>
    </div>
  );
}
