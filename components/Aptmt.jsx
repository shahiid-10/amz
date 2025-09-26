"use client";

import React, { useState } from "react";
import { Dialog, DialogContent, DialogTrigger } from "./ui/dialog";
import { Button } from "./ui/button";

const Aptmt = () => {
  const [form, setForm] = useState({
    title: "",
    aptmt_Id: "",
    shipment_Ids: "",
    aptmt_date: "",
    skus: "",
    notes: "",
    FC: "",
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    console.log("form submitted", form);
  };

  return (
    <div>
      <Dialog>
        <DialogTrigger asChild>
          <Button variant="outline">Add Aptmt</Button>
        </DialogTrigger>
        <DialogContent>
          <div className="grid gap-4">
            <input
              className="col-span-2 p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-black"
              placeholder="Appointment Title"
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
              required
            />
            <input
              className="p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-black"
              placeholder="Appointment ID"
              type="number"
              value={form.aptmt_Id}
              onChange={(e) =>
                setForm({ ...form, aptmt_Id: Number(e.target.value) })
              }
              required
            />
            <input
              className="p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-black"
              placeholder="Shipment IDs (comma separated)"
              value={form.shipment_Ids}
              onChange={(e) =>
                setForm({ ...form, shipment_Ids: e.target.value })
              }
              required
            />
            <input
              className="col-span-2 p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-black"
              type="date"
              value={form.aptmt_date}
              onChange={(e) => setForm({ ...form, aptmt_date: e.target.value })}
              required
            />
            <input
              className="col-span-2 p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-black"
              placeholder="SKUs (comma separated)"
              value={form.skus}
              onChange={(e) => setForm({ ...form, skus: e.target.value })}
              required
            />
            <textarea
              className="col-span-2 p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-black"
              placeholder="Notes"
              rows="4"
              value={form.notes}
              onChange={(e) => setForm({ ...form, notes: e.target.value })}
            />
            <select
              className="col-span-2 p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-black"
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
              onClick={handleSubmit}
              className="col-span-2 bg-red-600 text-white p-3 rounded-lg font-semibold hover:bg-black hover:text-white transition-colors"
            >
              Add Appointment
            </button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default Aptmt;
