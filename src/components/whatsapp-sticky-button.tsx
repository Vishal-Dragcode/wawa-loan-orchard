import { useState } from "react";
import { ArrowUpRight, MessageCircle, X } from "lucide-react";

const quickTopics = [
  "Compare Home Loan options",
  "Estimate monthly EMI & tenure",
  "Business / Loan Against Property guide",
  "Education or Vehicle loan planning",
];

function WhatsAppIcon({ className = "size-7" }: { className?: string }) {
  return (
    <svg aria-hidden="true" className={className} fill="currentColor" viewBox="0 0 24 24">
      <path d="M20.52 3.48A11.86 11.86 0 0 0 12.06 0C5.49 0 .16 5.33.16 11.9c0 2.1.55 4.15 1.59 5.96L0 24l6.33-1.66a11.86 11.86 0 0 0 5.73 1.46h.01c6.57 0 11.9-5.33 11.9-11.9 0-3.18-1.24-6.17-3.45-8.42ZM12.07 21.8h-.01a9.86 9.86 0 0 1-5.03-1.38l-.36-.21-3.76.99 1-3.66-.24-.38a9.86 9.86 0 0 1-1.51-5.26c0-5.45 4.44-9.89 9.9-9.89 2.64 0 5.13 1.03 7 2.9a9.82 9.82 0 0 1 2.9 7c0 5.45-4.44 9.89-9.89 9.89Zm5.43-7.41c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.95 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.14-.14.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.08-.8.37-.27.3-1.04 1.02-1.04 2.48 0 1.46 1.07 2.88 1.22 3.08.15.2 2.1 3.21 5.09 4.5.71.31 1.27.49 1.7.63.71.23 1.36.2 1.87.12.57-.09 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35Z" />
    </svg>
  );
}

export function WhatsAppStickyButton() {
  const [open, setOpen] = useState(false);
  const [selectedTopic, setSelectedTopic] = useState(quickTopics[0]!);

  const whatsappUrl = `https://wa.me/?text=${encodeURIComponent(
    `Hi Wawa Finance, I'd like guidance on: ${selectedTopic}`,
  )}`;

  return (
    <div className="fixed bottom-5 left-5 z-40 flex flex-col items-start gap-3">
      {open ? (
        <div
          aria-label="WhatsApp quick assistant"
          className="ui-pop-bounce w-72 overflow-hidden rounded-2xl border border-border bg-white shadow-2xl sm:w-80"
          role="dialog"
        >
          <div className="wawa-gradient flex items-center justify-between gap-3 px-4 py-3 text-white">
            <div className="flex items-center gap-2.5">
              <span className="grid size-8 place-items-center rounded-full bg-[#25D366] text-white">
                <MessageCircle aria-hidden="true" className="size-4" />
              </span>
              <div>
                <p className="font-display text-sm font-bold leading-tight">Wawa Finance Assist</p>
                <p className="text-xs text-white/85">Pick a loan topic to share</p>
              </div>
            </div>
            <button
              aria-label="Close WhatsApp assistant"
              className="grid size-7 cursor-pointer place-items-center rounded-full bg-white/15 text-white transition-colors hover:bg-white/25"
              onClick={() => setOpen(false)}
              type="button"
            >
              <X aria-hidden="true" className="size-4" />
            </button>
          </div>

          <div className="grid gap-2 p-4">
            <p className="text-xs font-semibold text-muted-foreground">Choose a topic:</p>
            {quickTopics.map((topic) => (
              <button
                className={`cursor-pointer rounded-xl border px-3 py-2 text-left text-xs font-medium transition-colors ${
                  selectedTopic === topic
                    ? "border-accent bg-brand-tint font-semibold text-primary"
                    : "border-border bg-background text-foreground hover:bg-muted/60"
                }`}
                key={topic}
                onClick={() => setSelectedTopic(topic)}
                type="button"
              >
                {topic}
              </button>
            ))}

            <a
              className="mt-2 inline-flex h-10 items-center justify-center gap-2 rounded-full bg-[#25D366] px-4 text-xs font-bold text-white shadow-sm transition-colors hover:bg-[#1ebe5b]"
              href={whatsappUrl}
              rel="noopener noreferrer"
              target="_blank"
            >
              <WhatsAppIcon className="size-4" />
              <span>Continue to WhatsApp</span>
              <ArrowUpRight aria-hidden="true" className="size-3.5" />
            </a>
          </div>
        </div>
      ) : null}

      <button
        aria-expanded={open}
        aria-label="Chat on WhatsApp"
        className="ui-float-bounce ui-btn-bounce group relative grid size-14 cursor-pointer place-items-center rounded-full bg-[#25D366] text-white shadow-[0_10px_25px_rgba(37,211,102,0.42)] hover:bg-[#1ebe5b] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#25D366]"
        onClick={() => setOpen((prev) => !prev)}
        type="button"
      >
        <span
          aria-hidden="true"
          className="absolute inset-0 -z-10 animate-ping rounded-full bg-[#25D366]/35 [animation-duration:2.6s]"
        />
        <WhatsAppIcon className="size-7" />
        <span className="pointer-events-none absolute left-16 whitespace-nowrap rounded-full bg-[#1f171b] px-3 py-1.5 text-xs font-semibold text-white opacity-0 shadow-md transition-opacity group-hover:opacity-100">
          WhatsApp Help
        </span>
      </button>
    </div>
  );
}
