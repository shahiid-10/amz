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

const Appointment = ({ isOpen, onClose, initialData = null }) => {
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

  const handleSubmit = async (e) => {
    e.preventDefault();
    console.log("form submitted with data:", form);
    // Remember to convert date to ISO string for your backend
    const dataToSubmit = {
        ...form,
        aptmt_date: form.aptmt_date.toISOString(),
        shipment_Ids: form.shipment_Ids.split(',').map(s => s.trim()),
        skus: form.skus.split(',').map(s => s.trim()),
    };
    console.log(dataToSubmit);
    onClose();
  };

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