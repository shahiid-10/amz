// src/components/Dashboard.jsx
"use client";

import React, { useState, useEffect } from "react";
import { Playfair_Display } from "next/font/google";
import { Button } from "./ui/button";
import Appointment from "./Appointment"; // Assuming this is your modal/form component
import { Trash2 } from "lucide-react"; // Example icon for the delete button
import axios from "axios";

const mockAppointments = [
  {
    _id: "65076e789f81c96b86d9a910",
    title: "FBA Shipment",
    shipment_Ids: ["S001", "S002"],
    aptmt_Id: 101,
    aptmt_date: "2025-10-01T10:00:00.000Z",
    skus: ["SKU123", "SKU456"],
    notes: "Fragile items, handle with care.",
    status: "pending",
    FC: "BOM5",
  },
  {
    _id: "65076e789f81c96b86d9a911",
    title: "Resupply",
    shipment_Ids: ["S003"],
    aptmt_Id: 102,
    aptmt_date: "2025-09-28T14:30:00.000Z",
    skus: ["SKU789"],
    notes: "",
    status: "completed",
    FC: "BLR8",
  },
];

const Dashboard = () => {
  const [appointments, setAppointments] = useState([]);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingAppointment, setEditingAppointment] = useState(null);

  const getAppointmetns = async () => {
    try {
      const res = await axios.get("/api/appointments")
      console.log(res.data);
      setAppointments(res.data);
    } catch (error) {
      console.log(error)
    }
  }

  // const handleUpdateAppointment = (updatedAppointment) => {
  //   setAppointments(prevAppointments => 
  //     prevAppointments.map(apt => 
  //       // Check if the current appointment's aptmt_Id matches the updated one
  //       apt.aptmt_Id === updatedAppointment.aptmt_Id 
  //         ? { 
  //             ...updatedAppointment, 
  //             // Keep the Mongoose _id for consistency if the update response doesn't return it

  //           } 
  //         : apt
  //     )
  //   );
  // };
  const handleAddAppointment = (newAppointment) => {
    setAppointments(prevAppointments => [newAppointment, ...prevAppointments]);
  };

  useEffect(() => {
    getAppointmetns();
  }, [])

  const handleEditClick = (appointment) => {
    setEditingAppointment(appointment);
    setIsDialogOpen(true);
  };

  const handleAddClick = () => {
    setEditingAppointment(null);
    setIsDialogOpen(true);
  };

  const handleCloseDialog = () => {
    setIsDialogOpen(false);
    setEditingAppointment(null);
  };

  // New function for handling deletion
  const handleDeleteClick = async (id) => {
    if (window.confirm("Are you sure you want to delete this appointment?")) {
      // const updatedAppointments = appointments.filter((apt) => apt._id !== id);
      // setAppointments(updatedAppointments);
      // In a real application, you would also make an API call here to delete from the database.
      try {
        await axios.delete(`/api/appointments/${id}`)
        getAppointmetns();
      } catch (error) {
        
      }
      console.log(`Deleting appointment with ID: ${id}`);
    }
  };

  const formatDate = (dateString) => {
    const options = {
      year: "numeric",
      month: "long",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    };
    return new Date(dateString).toLocaleDateString(undefined, options);
  };

  return (
    <div className="min-h-screen  p-4 sm:p-8">
      <div className="flex justify-between items-center mb-8">
        {/* <div className="title  sm:text-5xl font-medium dark:text-white text-black ">
          Upcoming Amazon Appointments, <span className='font-bold'>RRO</span>
        </div> */}
        <h1 className="scroll-m-20 text-center text-4xl font-bold tracking-tight text-balance font-playfair_display">
          Upcoming Amazon Appointments,{" "}
          <span className="text-red-600">RRO</span>
        </h1>
        <Button onClick={handleAddClick} variant="default" className={""}>
          Add New Appointment
        </Button>
      </div>

      <div className="aptmts grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 font-sans">
        {appointments.length > 0 ? (
          appointments.map((apt) => (
            <div
              key={apt._id}
              className={`
                  p-6 rounded-xl shadow-sm dark:shadow-none hover:shadow-2xl transition-shadow duration-300
                border-l-4 ${
                  apt.status === "pending"
                    ? "border-amber-500 dark:border-amber-500 dark:border-l-4 dark:border-0"
                    : "border-emerald-500 dark:border-emerald-500  dark:border-l-4"
                }
              `}
            >
              <h2 className="text-xl font-bold text-gray-900 dark:text-white py-1 truncate mb-1">
                {apt.title}
              </h2>
              <div className="text-gray-600 text-sm mb-4 flex items-center ">
                <span className="font-semibold text-gray-800 dark:text-white/60 mr-2">
                  Status:
                </span>
                <span
                  className={`
                  inline-block px-2 py-1 rounded-full text-xs font-medium
                  ${
                    apt.status === "pending"
                      ? "bg-amber-100 text-amber-800"
                      : "bg-emerald-100 text-emerald-800"
                  }
                `}
                >
                  {apt.status}
                </span>
              </div>
              <ul className="text-gray-700 dark:text-white/70 space-y-2 text-sm font-bold ">
                <li>
                  <span className="font-semibold text-gray-800 dark:text-gray-200 ">
                    Appointment ID:
                  </span>{" "}
                  {apt.aptmt_Id}
                </li>
                <li>
                  <span className="font-semibold text-gray-800 dark:text-gray-200">
                    Date:
                  </span>{" "}
                  {formatDate(apt.aptmt_date)}
                </li>
                <li>
                  <span className="font-semibold text-gray-800 dark:text-gray-200">
                    FC:
                  </span>{" "}
                  <span className="ml-1 font-mono text-gray-600 dark:text-gray-200">
                    {apt.FC}
                  </span>
                </li>
                <li>
                  <span className="font-semibold text-gray-800 dark:text-gray-200">
                    SKUs:
                  </span>{" "}
                  {apt.skus.join(", ")}
                </li>
                <li>
                  <span className="font-semibold text-gray-800 dark:text-gray-200">
                    Notes:
                  </span>{" "}
                  {apt.notes}
                </li>
                <li>
                  <span className="font-semibold text-gray-800 dark:text-gray-200">
                    Shipments:
                  </span>{" "}
                  {apt.shipment_Ids.join(", ")}
                </li>
              </ul>
              <div className="mt-6 flex gap-2">
                <Button
                  onClick={() => handleEditClick(apt)}
                  className="flex-1  dark:text-black font-semibold cursor-pointer"
                >
                  Edit
                </Button>
                <Button
                  onClick={() => handleDeleteClick(apt.aptmt_Id)}
                  className="bg-red-600 hover:bg-red-700 cursor-pointer"
                >
                  <Trash2 size={16} color="white" />
                </Button>
              </div>
            </div>
          ))
        ) : (
          <p className="text-gray-500 text-center col-span-full">
            No upcoming appointments found.
          </p>
        )}
      </div>

      {/* The single, reusable dialog component */}
      <Appointment
        isOpen={isDialogOpen}
        onClose={handleCloseDialog}
        initialData={editingAppointment}
      />
    </div>
  );
};

export default Dashboard;
