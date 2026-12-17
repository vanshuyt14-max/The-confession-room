import { createFileRoute, Link } from "@tanstack/react-router";

import { SchoolLogo } from "@/components/SchoolLogo";
import { Button } from "@/components/ui/button";

const description =
  "Every classroom has secrets. Every friendship has stories. Share a funny incident, a memory or a harmless school secret — and get officially certified.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "The Confession Room — No Names. Just Memories." },
      { name: "description", content: description },
      { property: "og:title", content: "The Confession Room — No Names. Just Memories." },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const STEPS = [
  ["I", "Confess", "Tell us the story only your bench knows."],
  ["II", "Get certified", "Receive an official, very unserious award."],
  ["III", "Share", "Send your certificate to the whole gang."],
] as const;

function Index() {
  return (
    <div className="mx-auto flex w-full max-w-5xl flex-1 flex-col items-center justify-center px-5 py-14 text-center sm:py-20">
      <SchoolLogo priority className="size-28 animate-fade-up sm:size-36" />
      <p
        className="mt-8 animate-fade-up text-xs tracking-[0.5em] text-gold uppercase"
        style={{ animationDelay: "0.1s" }}
      >
        Farewell 2026–27
      </p>
      <h1
        className="mt-4 animate-fade-up text-4xl leading-tight font-black text-gold-gradient sm:text-6xl lg:text-7xl"
        style={{ animationDelay: "0.2s" }}
      >
        THE CONFESSION ROOM
      </h1>
      <p
        className="mt-3 animate-fade-up font-display text-sm tracking-[0.35em] text-gold-soft uppercase sm:text-base"
        style={{ animationDelay: "0.3s" }}
      >
        No Names. Just Memories.
      </p>
      <blockquote
        className="mt-10 max-w-3xl animate-fade-up font-serif text-2xl leading-snug text-foreground italic sm:text-4xl"
        style={{ animationDelay: "0.45s" }}
      >
        “Every classroom has secrets. Every friendship has stories. It's time to confess!”
      </blockquote>
      <p
        className="mt-6 max-w-xl animate-fade-up text-base leading-relaxed text-muted-foreground sm:text-lg"
        style={{ animationDelay: "0.6s" }}
      >
        Share a funny incident, an unforgettable memory or a harmless school secret. No judgement, just
        memories!
      </p>
      <div className="mt-10 animate-fade-up" style={{ animationDelay: "0.75s" }}>
        <Button asChild variant="gold" size="xl">
          <Link to="/confess">Enter the Confession Room</Link>
        </Button>
      </div>
      <ol
        className="mt-16 grid w-full animate-fade-up gap-4 sm:grid-cols-3"
        style={{ animationDelay: "0.9s" }}
      >
        {STEPS.map(([n, title, text]) => (
          <li
            key={n}
            className="rounded-lg border border-border bg-card/60 p-6 shadow-card backdrop-blur-sm transition-colors hover:border-gold/50"
          >
            <span className="font-display text-2xl text-gold">{n}</span>
            <h2 className="mt-2 text-base font-bold tracking-[0.2em] uppercase">{title}</h2>
            <p className="mt-2 text-sm text-muted-foreground">{text}</p>
          </li>
        ))}
      </ol>
    </div>
  );
}
