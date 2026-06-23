"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useState } from "react";
import PrayerForm from "./prayerForm";


export default function PrayerRequestPage() {
  const [submitted, setSubmitted] = useState(false);



  return (
    <main className="min-h-screen bg-white">
      {/* Hero */}
     

      {/* Form */}
      <PrayerForm 
      setSubmitted={setSubmitted}
      submitted={submitted} />

      {/* Scripture banner */}
      <section className=" bg-[#FAFAFA] py-12 text-center px-6">
        <p className="text-[#C9A84C] text-lg font-medium italic max-w-2xl mx-auto">
          &ldquo;The effective, fervent prayer of a righteous man avails much.&rdquo;
        </p>
        <p className="text-[#0A1F44] text-sm mt-2">James 5:16</p>
      </section>
    </main>
  );
}