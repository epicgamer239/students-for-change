import CallToAction from "@/components/CallToAction";
import Hero from "@/components/Hero";
import Mission from "@/components/Mission";
import Programs from "@/components/Programs";
import Stats from "@/components/Stats";
import UpcomingEvents from "@/components/UpcomingEvents";

export default function Home() {
  return (
    <>
      <Hero />
      <Stats />
      <Mission />
      <Programs />
      <UpcomingEvents />
      <CallToAction />
    </>
  );
}
