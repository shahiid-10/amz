"use client"
import Appointments from "@/components/Appointment";
import Aptmt from "@/components/Aptmt";
import Dashboard from "@/components/Dashboard";
import Appointment from "@/components/Appointment";

export default function Home() {
  
  return (
    <>
      <div className="absolute top-5 right-5">
        <Appointment/>
      </div>
      <div>
        <Dashboard/>
      </div>
    </>
  );
}
