"use client";

import { formatDate, upcomingOnly } from "@/lib/hooks/useDates";
import { useEvents } from "@/lib/hooks/useEvents";
import { useEffect, useState } from "react";
import Spinner from "../spinner";
import Subscribe from "../Home/subscribe";

export default function Events() {
  const [activeTab, setActiveTab] = useState("All Events");

  const [countdown, setCountdown] = useState({
    days: "00",
    hours: "00",
    mins: "00",
    secs: "00",
  });
  
  const {events: allEvents, loading} = useEvents()

  // Only events whose date hasn't passed, soonest first
  const events = upcomingOnly(allEvents)
  const nextEvent = events[0];


  useEffect(() => {
     
    const target = new Date(nextEvent?.date);

    const updateCountdown = () => {
      const diff = target.getTime() - Date.now();

      if (diff <= 0) return;

      setCountdown({
        days: String(Math.floor(diff / 86400000)).padStart(2, "0"),
        hours: String(
          Math.floor((diff % 86400000) / 3600000)
        ).padStart(2, "0"),
        mins: String(
          Math.floor((diff % 3600000) / 60000)
        ).padStart(2, "0"),
        secs: String(
          Math.floor((diff % 60000) / 1000)
        ).padStart(2, "0"),
      });
    };

    updateCountdown();

    const interval = setInterval(updateCountdown, 1000);

    return () => clearInterval(interval);
  }, [nextEvent?.date]);


  const tabs = [
    "All Events",
    "Worship",
    "Prayer",
    "Youth",
    "Outreach",
    "Teaching",
    "service",
    "fellowship"
  ];


    if (loading){
    return(
        <div className="mt-5">
            <Spinner text="Loading Events..." />
        </div>
    )
  }

 const filteredEvents = events.filter((event) => {
  const tab = activeTab.toLowerCase();

  return (
    tab === "all events" ||
    event.eventType?.toLowerCase().includes(tab)
  );
});
  
 
    
     

  

  return (
    <main>

      

      {/* Countdown */}
      {nextEvent && <section className="bg-[#C0152A] px-6 lg:px-20 py-5">
        <div className="flex flex-col lg:flex-row justify-between items-center gap-6">
          <div>
            <p className="uppercase text-xs tracking-widest text-white/70">
              Next  Event
            </p>

            <h2 className="text-white text-xl font-bold">
              {nextEvent?.title}
            </h2>
          </div>

          <div className="flex gap-6">
            {Object.entries(countdown).map(([key, value]) => (
              <div key={key} className="text-center">
                <div className="text-3xl font-bold text-white">
                  {value}
                </div>

                <div className="text-xs uppercase text-white/70">
                  {key}
                </div>
              </div>
            ))}
          </div>

          <button className="bg-white text-[#C0152A] px-6 py-3 rounded-lg font-semibold">
            <a href={nextEvent?.link}>Reserve A Seat</a>
          </button>
        </div>
      </section>
}

      {/* Filter */}
      <section className="px-6 lg:px-20 py-8 border-b">
        <div className="flex flex-wrap gap-2">
          {tabs.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition ${
                activeTab === tab
                  ? "bg-[#0A1F44] text-white"
                  : "bg-slate-100"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </section>

      {/* Featured Event */}
      { nextEvent && <section className="px-6 lg:px-20 py-16">
        <div className="grid lg:grid-cols-2 rounded-2xl overflow-hidden border">
          <div className="bg-linear-to-br from-[#132a5c] to-[#0A1F44] min-h-80 bg-no-repeat bg-center bg-cover  flex items-center justify-center text-7xl"
          style={{ backgroundImage: `url(${nextEvent?.banner})` }}
          >
        
          </div>

          <div className="p-10">
            <span className="bg-red-100 text-red-700 px-4 py-1 rounded-full text-xs font-bold">
              Featured
            </span>

            <h2 className="text-4xl font-bold mt-4">
              {nextEvent?.title}
            </h2>

            <p className="mt-4 text-slate-600">
              {nextEvent?.description}
            </p>

            <div className="flex gap-4 mt-8">
             { nextEvent?.link &&  <button className="bg-[#C0152A] text-white px-6 py-3 rounded-lg">
                <a href={nextEvent.link}>Learn More</a> 
              </button>}

              {/* <button className="border px-6 py-3 rounded-lg">
                Add To Calendar
              </button> */}
            </div>
          </div>
        </div>
      </section>}

      {/* Event Cards */}
      <section className="px-6 lg:px-20 pb-20">
        <h2 className="text-3xl font-bold mb-8">
          Upcoming Events
        </h2>

        {!filteredEvents.length && (
          <div className="rounded-xl border border-dashed p-10 text-center text-slate-500">
            <p className="font-semibold text-slate-700">There are no upcoming events</p>
            <p className="mt-1 text-sm">Check back later.</p>
          </div>
        )}

        <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-6">
          {filteredEvents.map((event) => (
            <div
              key={event.title}
              className="border rounded-xl overflow-hidden hover:shadow-lg transition"
            >
              <div
                className={`h-120 bg-linear-to-br bg-cover bg-center bg-no-repeat  flex items-center justify-center text-5xl`}
                style={{ backgroundImage: `url(${event.banner})` }}
              >
                
              </div>

              <div className="p-5">
                <p className="text-xs uppercase tracking-widest text-red-600 font-bold">
                  {event.eventType}
                </p>

                <h3 className="text-xl font-semibold mt-2">
                  {event.title}
                </h3>

                <p className="text-sm text-slate-500 mt-4">
                  {formatDate(event.date)}
                </p>

                <p className="text-sm text-slate-500 ">
                  {event.location}
                </p>

                <div className="flex justify-between items-center border-t pt-4 mt-5">
                  { event.link && <button className="text-red-600 font-semibold">
                    <a href={event.link}> Register</a> →
                  </button>}

                  {/* <span className="text-xs text-slate-500">
                    {event.status}
                  </span> */}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Subscribe */}
      {/* <section className="bg-[#0A1F44] py-24 px-6 text-center">
        <h2 className="text-5xl text-white font-bold">
          Never Miss An Event
        </h2>

        <p className="text-slate-300 mt-4">
          Subscribe to receive updates and reminders.
        </p>

        <div className="flex flex-col md:flex-row gap-4 max-w-xl mx-auto mt-8">
          <input
            type="email"
            placeholder="Your email address"
            className="flex-1 bg-white/10 border border-white/20 rounded-lg px-4 py-3 text-white"
          />

          <button className="bg-[#C0152A] text-white px-6 rounded-lg">
            Subscribe
          </button>
        </div>
      </section> */}

      <Subscribe />
    </main>
  );
}