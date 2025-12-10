import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { Projects } from "@/components/Projects";
import { SkillMatrix } from "@/components/SkillMatrix";
import { Timeline } from "@/components/Timeline";

export default function Home() {
  return (
    <div className="relative flex min-h-screen flex-col">
      <div className="pointer-events-none absolute inset-0 -z-10 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-[0.02]" />
      <Header />
      <main className="mx-auto flex w-full max-w-5xl flex-1 flex-col gap-24 px-6 pb-24 pt-24 md:px-8 lg:px-0">
        <Hero />
        <Projects />
        <Timeline />
        <SkillMatrix />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
