"use client";
import axios from "axios";
import { useRouter } from "next/navigation";
import { useState } from "react";
export default function Appointments() {
  const [form, setForm] = useState({
    title: "",
    aptmt_Id: "",
    shipment_Ids: "",
    aptmt_date: "",
    skus: "",
    notes: "",
    FC: "",
  });

  const router = useRouter();

  // const handleSubmit = async (e) => {
  //   e.preventDefault();
  //   console.log(form);
  //   await fetch("/api/new-appointment", {
  //     method: "POST",
  //     headers: { "Content-Type": "application/json" },
  //     body: JSON.stringify({
  //       ...form,
  //       skus: form.skus.split(",").map(s => s.trim()),
  //       shipment_Ids: form.shipment_Ids.split(",").map(s => s.trim())
  //     }),
  //   });
  //   setForm({
  //     title: "",
  //     aptmt_Id: "",
  //     shipment_Ids: "",
  //     aptmt_date: "",
  //     skus: "",
  //     notes: "",
  //     FC: ""
  //   });
  //   // location.reload();
  // };

  //  const handleSubmit = async (e) => {
  //   e.preventDefault();
  //   console.log(form);

  //   // Check for required fields before submitting
  //   if (!form.title || !form.aptmt_Id || !form.shipment_Ids || !form.aptmt_date || !form.skus || !form.FC) {
  //     alert("Please fill in all required fields.");
  //     return;
  //   }

  //   try {
  //     await axios.post("/api/new-appointment", {
  //       ...form,
  //       skus: form.skus.split(",").map(s => s.trim()),
  //       shipment_Ids: form.shipment_Ids.split(",").map(s => s.trim())
  //     });

  //     // Clear the form on success
  //     setForm({
  //       title: "",
  //       aptmt_Id: "",
  //       shipment_Ids: "",
  //       aptmt_date: "",
  //       skus: "",
  //       notes: "",
  //       FC: ""
  //     });

  //     // Call the success callback provided by the parent
  //     if (onSuccess) {
  //       onSuccess();
  //     }
  //     // Call the success callback provided by the parent
  //   } catch (error) {
  //     console.error("Failed to submit appointment:", error);
  //     // Access the error message from the Axios response
  //   }
  // };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const newAppointment = {
      ...form,
      skus: form.skus.split(",").map((s) => s.trim()),
      shipment_Ids: form.shipment_Ids.split(",").map((s) => s.trim()),
    };

    try {
      await axios.post("/api/appointments", newAppointment);
      // await fetch("/api/appointments", {
      //   method: "POST",
      //   headers: { "Content-Type": "application/json" },
      //   body: JSON.stringify({
      //     ...form,
      //     skus: form.skus.split(",").map(s => s.trim()),
      //     shipment_Ids: form.shipment_Ids.split(",").map(s => s.trim())
      //   }),
      // });

      // Clear form
      setForm({
        title: "",
        aptmt_Id: "",
        shipment_Ids: "",
        aptmt_date: "",
        skus: "",
        notes: "",
        FC: "",
      });

      location.reload();
    } catch (error) {
      console.error("Failed to submit appointment:", error);
    }
  };

  return (
    <div className="bg-white rounded-xl p-8">
      <h1 className="text-3xl font-extrabold text-center text-gray-800 mb-6">
        📦 Amazon FBA Appointments
      </h1>

      <div className="border text-black border-gray-200 p-6 rounded-lg">
        <h2 className="text-2xl font-semibold text-gray-700 mb-4">
          Add New Appointment
        </h2>
        <form
          onSubmit={handleSubmit}
          className="grid grid-cols-1 md:grid-cols-2 gap-4"
        >
          <input
            className="col-span-2 p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Appointment Title"
            value={form.title}
            onChange={(e) => setForm({ ...form, title: e.target.value })}
            required
          />
          <input
            className="p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Appointment ID"
            type="number"
            value={form.aptmt_Id}
            onChange={(e) =>
              setForm({ ...form, aptmt_Id: Number(e.target.value) })
            }
            required
          />
          <input
            className="p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Shipment IDs (comma separated)"
            value={form.shipment_Ids}
            onChange={(e) => setForm({ ...form, shipment_Ids: e.target.value })}
            required
          />
          <input
            className="col-span-2 p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            type="date"
            value={form.aptmt_date}
            onChange={(e) => setForm({ ...form, aptmt_date: e.target.value })}
            required
          />
          <input
            className="col-span-2 p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="SKUs (comma separated)"
            value={form.skus}
            onChange={(e) => setForm({ ...form, skus: e.target.value })}
            required
          />
          <textarea
            className="col-span-2 p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Notes"
            rows="4"
            value={form.notes}
            onChange={(e) => setForm({ ...form, notes: e.target.value })}
          />
          <select
            className="col-span-2 p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            value={form.FC}
            onChange={(e) => setForm({ ...form, FC: e.target.value })}
            required
          >
            <option value="" disabled>
              Select Fulfillment Center
            </option>
            <option value="BOM5">BOM5</option>
            <option value="BOM7">BOM7</option>
            <option value="BLR8">BLR8</option>
            <option value="BLR7">BLR7</option>
            <option value="CCX1">CCX1</option>
            <option value="PNQ3">PNQ3</option>
          </select>
          <button
            type="submit"
            className="col-span-2 bg-blue-600 text-white p-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors"
          >
            Add Appointment
          </button>
        </form>
      </div>
    </div>
  );
}
