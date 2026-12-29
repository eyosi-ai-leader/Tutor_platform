import Hero from "@/components/home/Hero";
import LearnerPaths from "@/components/home/LearnerPaths";
import Languages from "@/components/home/Languages";

export default function HomePage() {
  return (
    <main className="flex-1">
      <Hero />
      <LearnerPaths />
      <Languages />
    </main>
  );
}
