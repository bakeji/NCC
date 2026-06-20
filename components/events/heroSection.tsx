import Image from "next/image";

export default function HeroSection(){
    return(
        <section className="bg-[#0A1F44] px-6 lg:px-20 py-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <p className="uppercase tracking-[0.2em] text-[#D4A845] text-xs font-bold">
              Community & Worship
            </p>

            <h1 className="text-5xl lg:text-6xl font-bold text-white mt-4">
              Events at NCC Ifako
            </h1>

            <p className="text-slate-300 mt-6 max-w-xl">
              Gather with us for worship, fellowship and growth.
              There's always something happening at New Covenant Church.
            </p>
          </div>

          <div className="hidden lg:flex gap-4">
            <div className="flex-1 bg-white/10 bg-center bg-cover bg-no-repeat border border-white/20 rounded-t-xl p-6 h-56 flex items-end"
            
            style={{ backgroundImage: "url('/events/event 1.jpg')" }}  >
                {/* <Image src='/events/event 1.jpg'  /> */}
              {/* <h3 className="text-white">
                Sunday Celebration Service
              </h3> */}
            </div>

            <div className="flex-1 bg-white/10 bg-center bg-cover bg-no-repeat border border-white/20 rounded-t-xl p-6 h-72 flex items-end"
            style={{ backgroundImage: "url('/events/event2.jpg')" }}  >
            
              {/* <h3 className="text-white">
                Annual Youth Summit
              </h3> */}
            </div>

            <div className="flex-1 bg-red-700/20 border bg-center bg-cover bg-no-repeat border-white/20  rounded-t-xl p-6 h-80 flex items-end"
            style={{ backgroundImage: "url('/events/event3.jpg')" }}  >
            
              {/* <h3 className="text-white"> */}
                {/* Night of Worship
              </h3> */}
            </div>
          </div>
        </div>
      </section>
    )
}