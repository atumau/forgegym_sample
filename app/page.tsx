import Hero from "@/components/hero/Hero";
import WhyChooseUs from "@/components/sections/WhyChooseUs";
import Services from "@/components/sections/Services";
import TrainersPreview from "@/components/sections/TrainersPreview";
import MembershipPlans from "@/components/sections/MembershipPlans";
import ClassesSchedule from "@/components/sections/ClassesSchedule";
import Results from "@/components/sections/Results";
import Reviews from "@/components/sections/Reviews";
import GalleryPreview from "@/components/sections/GalleryPreview";
import ConsultationCTA from "@/components/sections/ConsultationCTA";

export default function HomePage() {
  return (
    <>
      <Hero />
      <WhyChooseUs />
      <Services compact />
      <TrainersPreview />
      <MembershipPlans />
      <ClassesSchedule preview />
      <Results />
      <Reviews />
      <GalleryPreview limit={8} />
      <ConsultationCTA />
    </>
  );
}
