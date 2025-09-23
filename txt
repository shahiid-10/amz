"use client";
import { useState, useEffect } from "react";
import Appointments from "@/components/Appointment";
import UpcomingAppointments from "@/components/UpcomingAppointments";
import Modal from "@/components/Modal";
import axios from "axios";

export default function Home() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [appointments, setAppointments] = useState([]);
  const [appointmentToEdit, setAppointmentToEdit] = useState(null);

  const fetchAppointments = async () => {
    try {
      const res = await axios.get("/api/appointments");
      setAppointments(res.data);
    } catch (error) {
      console.error("Failed to fetch appointments:", error);
    }
  };

  useEffect(() => {
    fetchAppointments();
  }, []);

  const handleOpenModal = () => {
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setAppointmentToEdit(null); // Clear the edit state when closing the modal
    setIsModalOpen(false);
  };

  const handleEdit = (appointment) => {
    setAppointmentToEdit(appointment);
    setIsModalOpen(true);
  };

  const handleUpdate = (updatedAppointment) => {
    setAppointments((prev) =>
      prev.map((appt) =>
        appt._id === updatedAppointment._id ? updatedAppointment : appt
      )
    );
    handleCloseModal();
  };

  const handleNewAppointmentSuccess = (newAppointment) => {
    setAppointments((prev) => [...prev, newAppointment]);
    handleCloseModal();
  };

  return (
    <div className="relative min-h-screen bg-gray-50 p-8 md:p-12">
      <div className="flex justify-between items-center mb-10">
        <h1 className="text-4xl md:text-5xl font-extrabold text-gray-800">
          Dashboard
        </h1>
        <button
          onClick={() => {
            setAppointmentToEdit(null); // Ensure we're adding a new one
            handleOpenModal();
          }}
          className="px-6 py-3 bg-blue-600 text-white font-bold rounded-full shadow-lg hover:bg-blue-700 transition-transform transform hover:scale-105"
        >
          ➕ Add Appointment
        </button>
      </div>
      <UpcomingAppointments appointments={appointments} onEdit={handleEdit} />

      <Modal isOpen={isModalOpen} onClose={handleCloseModal}>
        <Appointments
          onSuccess={
            appointmentToEdit ? handleUpdate : handleNewAppointmentSuccess
          }
          appointmentToEdit={appointmentToEdit}
        />
      </Modal>
    </div>
  );
}
