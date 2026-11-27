import { useEffect, useState } from "react";
import { Cookie } from "lucide-react";
import { Link } from "@tanstack/react-router";

const COOKIE_CONSENT_KEY = "implantcost-cookie-consent";

type ConsentChoice = "accepted" | "rejected";

export function CookieConsent() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    try {
      const savedChoice = window.localStorage.getItem(COOKIE_CONSENT_KEY);
      if (savedChoice !== "accepted" && savedChoice !== "rejected") {
        setVisible(true);
      }
    } catch {
      // If storage is unavailable, keep the banner visible for this visit.
      setVisible(true);
    }
  }, []);

  function choose(choice: ConsentChoice) {
    try {
      window.localStorage.setItem(COOKIE_CONSENT_KEY, choice);
    } catch {
      // The consent choice still applies for the current page view.
    }
    setVisible(false);
  }

  if (!visible) return null;

  return (
    <aside
      aria-label="Cookie consent"
      className="fixed inset-x-3 bottom-3 z-[60] rounded-2xl border border-white/15 bg-[#071c63] px-5 py-5 text-white shadow-2xl sm:inset-x-5 sm:bottom-5 sm:px-7 sm:py-6 lg:inset-x-8"
    >
      <div className="mx-auto flex max-w-7xl flex-col gap-5 lg:flex-row lg:items-center lg:gap-8">
        <div className="flex min-w-0 flex-1 items-start gap-3">
          <Cookie className="mt-1 h-7 w-7 shrink-0 text-[#f7c99b]" aria-hidden="true" />
          <div>
            <h2 className="text-xl font-bold tracking-tight sm:text-2xl">We Value Your Privacy</h2>
            <p className="mt-2 max-w-4xl text-sm leading-6 text-blue-50 sm:text-base sm:leading-7">
              We use cookies to improve your browsing experience, analyze website traffic,
              personalize content, and enhance our services. By clicking <strong>Accept</strong>,
              you consent to our use of cookies in accordance with our{" "}
              <Link
                to="/privacy-policy"
                className="font-medium text-[#ff8a00] underline decoration-[#ff8a00]/60 underline-offset-2 transition-colors hover:text-[#ffc078]"
              >
                Privacy Policy
              </Link>
              .
            </p>
          </div>
        </div>

        <div className="flex shrink-0 flex-col gap-3 sm:flex-row lg:min-w-[255px]">
          <button
            type="button"
            onClick={() => choose("rejected")}
            className="inline-flex min-h-12 items-center justify-center rounded-xl bg-white px-7 py-3 text-sm font-bold text-[#071c63] transition-colors hover:bg-blue-50 focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-[#071c63]"
          >
            Reject
          </button>
          <button
            type="button"
            onClick={() => choose("accepted")}
            className="inline-flex min-h-12 items-center justify-center rounded-xl bg-[#ff8a00] px-7 py-3 text-sm font-bold text-white transition-colors hover:bg-[#f07800] focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-[#071c63]"
          >
            Accept
          </button>
        </div>
      </div>
    </aside>
  );
}
