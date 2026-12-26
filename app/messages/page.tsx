import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Backdrop from "@/components/ui/Backdrop";
import Editable from "@/components/ui/Editable";
import MessageGrid from "@/components/MessageGrid";

export const metadata = {
  title: "Messages | Akintola Samuel",
  description: "Teaching from Akintola Samuel. Watch right here.",
};

export default function MessagesPage() {
  return (
    <>
      <Header />
      <main>
        <Backdrop variant="aurora-b">
          <section className="mx-auto max-w-6xl px-6 pb-8 pt-10 md:pb-10 md:pt-16">
            <Editable
              k="messages.heading"
              as="h1"
              className="block font-logo text-3xl font-medium tracking-[-0.015em] leading-[1.1] sm:text-4xl md:text-5xl"
            />
            <Editable
              k="messages.body"
              as="p"
              className="mt-4 block max-w-2xl text-base leading-relaxed text-ink/70 dark:text-paper/70 sm:text-lg"
            />
            <div className="mt-10 border-b border-ink/10 dark:border-paper/10" aria-hidden />
          </section>
          <div className="mx-auto max-w-6xl px-6 pb-24">
            <MessageGrid />
          </div>
        </Backdrop>
      </main>
      <Footer />
    </>
  );
}
