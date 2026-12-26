import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Courses from "@/components/Courses";
import Backdrop from "@/components/ui/Backdrop";
import Editable from "@/components/ui/Editable";

export const metadata = {
  title: "Relearn | Akintola Samuel",
  description: "Teachings and masterclasses by Akintola Samuel to watch, listen to, or download.",
};

export default function RelearnPage() {
  return (
    <>
      <Header />
      <main>
        <Backdrop variant="lattice">
          <section className="mx-auto max-w-6xl px-6 pb-10 pt-10 md:pb-12 md:pt-16">
            <Editable
              k="relearn.heading"
              as="h1"
              className="block font-logo text-3xl font-medium tracking-[-0.015em] leading-[1.1] sm:text-4xl md:text-5xl"
            />
            <Editable
              k="relearn.body"
              as="p"
              className="mt-4 block max-w-2xl text-base leading-relaxed text-ink/70 dark:text-paper/70 sm:text-lg"
            />
            <div className="mt-10 border-b border-ink/10 dark:border-paper/10" aria-hidden />
          </section>
          <Courses />
        </Backdrop>
      </main>
      <Footer />
    </>
  );
}
