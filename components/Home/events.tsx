"use client"
import { useEvents } from "@/lib/hooks/useEvents"
import Image from "next/image"
import Spinner from "../spinner"
import { formatDate, upcomingOnly } from "@/lib/hooks/useDates"
import Link from "next/link"
export default function Events(){
    const {events: allEvents, loading} = useEvents()
    const events = upcomingOnly(allEvents)



    return(
        <div className="bg-black p-10 pb-20 max-md:px-3  " >
            <div className="flex flex-col gap-4 text-white items-center justify-center text-center mb-10 " >
                <h1 className="font-heading max-md:text-2xl! " >Upcoming Events</h1>
                <p className="font-secondary max-md:text-[14px]! " >Join us for gatherings that bring our church family together.</p>
            </div>

            {loading &&   <Spinner text="loading events..." />}

            {!loading && !events.length && (
              <p className="text-center text-white/70 font-family-figtree mb-4">
                There are no upcoming events. Check back later.
              </p>
            )}

           <div className="grid grid-cols-3 gap-5 w-[95%] mx-auto max-lg:grid-cols-2 max-md:grid-cols-1">
  {events.slice(0, 6).map((event) => (
    <div
      key={event.id}
      className="bg-[#1E1E1E] rounded-xl overflow-hidden flex flex-col h-full"
    >
      <div className="relative w-full h-54">
        <Image
          src={event.banner || "/home/conf.png"}
          alt={event.title}
          fill
          className="object-cover"
        />
      </div>

      <div className="flex flex-col flex-1 p-5 gap-2">
        <h3 className="font-heading-secondary text-white max-md:text-[15px]!">
          {event.title}
        </h3>

        <p className="font-family-figtree text-[14px] text-[#FFDD55] max-md:text-[12px]">
          {formatDate(event.date)}
        </p>

        <p className="font-family-figtree text-[14px] text-white max-md:text-[12px] flex-1">
          {event.description}
        </p>
      </div>
    </div>
  ))}
</div>


           <div className="flex items-center text-center justify-center mt-8 " >
             <Link href='/events' className="text-white py-2.5 px-[6]  border-white border-[0.5px] rounded-lg heading-primary max-md:w-[90%] " >Learn More</Link>
           </div>
        </div>
    )
}