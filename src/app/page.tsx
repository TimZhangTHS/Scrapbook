import { Hero } from "@/components/Hero";
import { FloatingControls } from "@/components/FloatingControls";

export default function Home() {
  return (
    <main className="min-h-screen">
      <FloatingControls />
      <Hero />
    </main>
  );
}
