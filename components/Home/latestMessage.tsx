"use client"
import { useAudio } from "@/lib/hooks/useAudio";
import Image from "next/image";
import Spinner from "../spinner";
import { formatDate } from "@/lib/hooks/useDates";

export default function LatestMessage() {

    const {audios, loading} = useAudio()
    const latestSermon = audios.length > 0 ? audios.at(-1) : null;

  return (
    <div className="bg-[#FAFAFA] py-10 flex items-center flex-col max-lg:px-3">
      <div className="flex flex-col gap-2 text-center">
        <h1 className="font-heading">Latest Message</h1>
        <p className="font-secondary">
          Catch up on this week’s sermon and be encouraged in your walk with Christ.
        </p>
      </div>
      {loading && <Spinner text=" Loading Sermon...." />}


      <div className="mt-12 flex gap-8 items-center max-lg:flex-col">
        
        {/* Spotify Embed */}
        <div className="w-full max-w-[488px]">
          <iframe
            style={{ borderRadius: "12px" }}
            src={latestSermon?.audioUrl}
            width="100%"
            height="232"
            frameBorder="0"
            allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
            loading="lazy"
          ></iframe>
        </div>

        {/* Text */}
        <div className="flex flex-col gap-3">
          <h2 className="font-family-figtree text-[26px] font-semibold max-lg:text-center max-md:text-left">
           {latestSermon?.title}
          </h2>

          <p className="font-secondary text-[#1E1E1ECC] max-lg:text-center max-md:text-left">
            Speaker: {latestSermon?.speaker}
          </p>

          <p className="font-secondary text-[#1E1E1ECC] max-lg:text-center max-md:text-left">
            Date: {formatDate(latestSermon?.date || "")}
          </p>

          {/* <div className="flex gap-4 max-lg:items-center max-lg:justify-center max-md:flex-col">
            <button className="bg-[#02066F] text-white py-2.5 px-3 rounded-lg cursor-pointer max-md:w-full">
              Listen on Spotify
            </button>
          </div> */}
        </div>
      </div>
    </div>
  );
}