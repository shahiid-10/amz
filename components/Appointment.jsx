// src/components/AppointmentDialog.jsx
"use client";

import React, { useState, useEffect } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "./ui/dialog";
import { Button } from "./ui/button";
import { Popover, PopoverContent, PopoverTrigger } from "./ui/popover";
import { Calendar } from "./ui/calendar";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { format } from "date-fns";
import { CalendarIcon } from "lucide-react";
import { cn } from "@/lib/utils";
import axios from "axios";

const Appointment = ({ isOpen, onClose, initialData = null, }) => {
  const [form, setForm] = useState({
    title: "",
    aptmt_Id: "",
    shipment_Ids: "",
    aptmt_date: new Date(), // Use Date object for Calendar component
    skus: "",
    notes: "",
    FC: "",
  });

  useEffect(() => {
    if (initialData) {
      setForm({
        ...initialData,
        aptmt_date: new Date(initialData.aptmt_date),
        shipment_Ids: initialData.shipment_Ids.join(", "),
        skus: initialData.skus.join(", "),
      });
    } else {
      setForm({
        title: "",
        aptmt_Id: "",
        shipment_Ids: "",
        aptmt_date: new Date(),
        skus: "",
        notes: "",
        FC: "",
      });
    }
  }, [initialData]);

  // const handleSubmit = async (e) => {
  //   e.preventDefault();
    
  //   const isEditing = initialData && initialData._id; // Determine if we are editing
    
  //   const dataToSubmit = {
  //     ...form,
  //     aptmt_date: form.aptmt_date.toISOString(),
  //     // shipment_Ids: form.shipment_Ids.split(',').map(s => s.trim()).filter(s => s.length > 0),
  //     // skus: form.skus.split(',').map(s => s.trim()).filter(s => s.length > 0),
      
  //     // Crucially, include the Mongoose _id for PUT if editing
  //     // ...(isEditing && { _id: initialData._id }) 
  //   };

  //   try {
  //     let res;
      
  //     if (isEditing) {
  //       // CALL PUT
  //       res = await axios.put("/api/appointments", dataToSubmit); 
        
  //       // 1. State update for EDITING
  //       // We call the prop function to update the dashboard state
  //       onAppointmentUpdated(dataToSubmit); // Pass the local data to update the UI instantly
        
  //       console.log("Appointment Updated:", res.data);
  //     } else {
  //       // CALL POST
  //       res = await axios.post("/api/appointments", dataToSubmit);
        
  //       // 2. State update for CREATION
  //       // The POST response should return the newly created object, including its _id.
  //       // If your POST returns the new object, use res.data to update the state.
  //       // For simplicity here, we'll assume the POST response is the full new object:
  //       onAppointmentAdded(res.data);
        
  //       console.log("Appointment Created:", res.data);
  //     }
      
  //   } catch (error) {
  //     console.error("API Error:", error.response ? error.response.data : error.message);
  //     alert("An error occurred: " + (error.response?.data?.error || error.message));
  //   }
    
  //   // Close the dialog ONLY after successful update/creation
  //   onClose();
    
  //   // 🛑 REMOVE location.reload();
  // };
  
  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // 1. Prepare data for submission (same as before)
    const dataToSubmit = {
      ...form,
      // Convert Date object to ISO string
      aptmt_date: form.aptmt_date.toISOString(), 
      // Convert comma-separated strings to arrays
      shipment_Ids: form.shipment_Ids.split(',').map(s => s.trim()).filter(s => s.length > 0),
      skus: form.skus.split(',').map(s => s.trim()).filter(s => s.length > 0),
    };

    try {
      let res;
      
      // 2. Check if we are editing (has initialData and an _id)
      if (initialData && initialData._id) {
        // --- AXIOS.PUT IMPLEMENTATION ---
        // Pass the dataToSubmit object to the PUT endpoint
        res = await axios.put("/api/appointments", dataToSubmit);
        console.log("Appointment Updated:", res.data);
      } else {
        // --- AXIOS.POST (Creation) Implementation ---
        res = await axios.post("/api/appointments", dataToSubmit);
        console.log("Appointment Created:", res.data);
      }
      
      // 3. Handle success and close the dialog
      // You should show a success message here (e.g., toast) instead of just logging
      
    } catch (error) {
      console.error("API Error:", error.response ? error.response.data : error.message);
      // You should show an error message to the user here
      alert("An error occurred: " + (error.response?.data?.error || error.message));
    }
    
    // 4. Reload and close (this should ideally be a state update in Dashboard.jsx)
    location.reload(); 
    onClose();
  };

  // const handleSubmit = async (e) => {
  //   e.preventDefault();
  //   console.log("form submitted with data:", form);
  //   // Remember to convert date to ISO string for your backend
  //   const res = await axios.post("/api/appointments", form)
  //   const dataToSubmit = {
  //       ...form,
  //       aptmt_date: form.aptmt_date.toISOString(),
  //       shipment_Ids: form.shipment_Ids.split(',').map(s => s.trim()),
  //       skus: form.skus.split(',').map(s => s.trim()),
  //   };
  //   location.reload();
  //   onClose();
  // };

  const dialogTitle = initialData ? "Edit Appointment" : "Add Appointment";
  const submitButtonText = initialData ? "Save Changes" : "Add Appointment";

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="">
        <DialogHeader>
          <DialogTitle>{dialogTitle}</DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="grid gap-4 py-4 ">
          <input
            className="p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-black"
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
            onChange={(e) => setForm({ ...form, aptmt_Id: Number(e.target.value) })}
            required
          />
          <input
            className="p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-black"
            placeholder="Shipment IDs (comma separated)"
            value={form.shipment_Ids}
            onChange={(e) => setForm({ ...form, shipment_Ids: e.target.value })}
            required
          />
          
          {/* Calendar/Date Picker using Shadcn's Popover and Calendar components */}
          <Popover >
            <PopoverTrigger asChild>
              <Button
                variant={"outline"}
                className={cn(
                  "w-full  justify-start text-left font-normal p-4  ",
                  !form.aptmt_date && "text-muted-foreground"
                )}
              >
                <CalendarIcon className="mr-2 h-4 w-4" />
                {form.aptmt_date ? format(form.aptmt_date, "PPP") : <span>Pick a date</span>}
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-auto p-0" align="start">
              <Calendar
                mode="single"
                selected={form.aptmt_date}
                onSelect={(date) => {
                    if (date) {
                        setForm({ ...form, aptmt_date: date });
                    }
                }}
                initialFocus
              />
            </PopoverContent>
          </Popover>
          
          <input
            className="p-3 border col-span-2 border-gray-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-black"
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
          
          {/* Select component for Fulfillment Center */}
          <Select
            value={form.FC}
            onValueChange={(value) => setForm({ ...form, FC: value })}
            required
          >
            <SelectTrigger className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-black">
              <SelectValue placeholder="Select Fulfillment Center" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="BOM5">BOM5</SelectItem>
              <SelectItem value="BOM7">BOM7</SelectItem>
              <SelectItem value="BLR8">BLR8</SelectItem>
              <SelectItem value="BLR7">BLR7</SelectItem>
              <SelectItem value="CCX1">CCX1</SelectItem>
              <SelectItem value="PNQ3">PNQ3</SelectItem>
            </SelectContent>
          </Select>

          <Button type="submit" className="col-span-2 bg-gray-400 font-bold tracking-wide cursor-pointer ">
            {submitButtonText}
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default Appointment;