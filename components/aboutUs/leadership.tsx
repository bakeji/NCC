import Image from "next/image";

const leadershipData = [
  {
    id: 1,
    name: "Reverend Abimbola & Morinsola Oladipo",
    position: "National Overseer",
    img: "/aboutus/pb.jpeg",
  },
  {
    id: 2,
    name: "Reverend Omotayo & Oyenike Olokede",
    position: "Reverends",
    img: "/aboutus/pt.jpeg",
  },
  {
    id: 3,
    name: "Reverend Yomi Akindele",
    position: "Reverend",
    img: "/aboutus/.png",
  },
  {
    id: 4,
    name: "Reverend Gbenga Adeboye",
    position: "Reverend",
    img: "/aboutus/rev.png",
  },
];

export default function Leadership() {
  return (
    <section className="bg-black px-10 py-20 max-md:px-5">
      {/* Heading */}
      <div className="mx-auto mb-14 max-w-2xl text-center">
        <h2 className="font-heading text-white max-md:text-2xl!">
          Leadership Structure
        </h2>

        <p className="mt-3 font-secondary text-[#FFFFFFCC]">
          Meet the leaders dedicated to shepherding, teaching, and serving our
          church family.
        </p>
      </div>

      {/* Grid */}
      <div className="mx-auto grid max-w-6xl grid-cols-2 gap-8 max-md:grid-cols-1">
        {leadershipData.map((leader) => (
          <div
            key={leader.id}
            className="overflow-hidden rounded-2xl bg-[#1E1E1E] transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-black/30"
          >
            {/* Image */}
            <div className="relative aspect-[4/3] w-full">
              <Image
                src={leader.img}
                alt={leader.name}
                fill
                className="object-cover object-top transition-transform duration-500 hover:scale-105"
              />
            </div>

            {/* Content */}
            <div className="space-y-2 p-6 text-center">
              <h3 className="font-heading-secondary text-xl text-white">
                {leader.name}
              </h3>

              {leader.position && (
                <p className="font-family-figtree text-sm text-[#FFDD55]">
                  {leader.position}
                </p>
              )}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}