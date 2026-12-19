import type { Metadata } from "next";
import Header from "@/components/header";
import Footer from "@/components/footer";
import BuildingProject from "@/components/buildingProject/buildingProject";

export const metadata: Metadata = {
  title: "Building Project | New Covenant Church, Ifako",
  description:
    "Help build the new auditorium for New Covenant Church, Ifako on Oyemekun Street. See the designs and give to the Building Fund.",
};

export default function BuildingProjectPage() {
  return (
    <div>
      <Header />
      <BuildingProject />
      <Footer />
    </div>
  );
}
