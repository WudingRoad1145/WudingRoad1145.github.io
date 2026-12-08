"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  createContext,
  useContext,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type ComponentProps,
  type ReactNode,
} from "react";

type ScrollSpot = { url: string; y: number; section?: string; offset?: number; entryKey?: string };
// The Work index can itself have a homepage return point.
type ReturnSpot = ScrollSpot & { homeOrigin?: ScrollSpot };
const spotKey = "portfolioHomeSpot";
const originKey = "portfolioHomeOrigin";
const backKey = "portfolioCanGoBack";
const ReturnContext = createContext<{
  origin: ReturnSpot | null;
  restore: (spot: ReturnSpot) => void;
}>({ origin: null, restore: () => {} });

function spotPath(spot: ScrollSpot | null) {
  return spot?.url.split(/[?#]/, 1)[0];
}

// Entry keys distinguish two visits to the same URL, including fragment visits.
function browserNavigation() {
  type Entry = { key: string; index: number };
  return (window as Window & {
    navigation?: { currentEntry: Entry | null; entries: () => Entry[] };
  }).navigation;
}

/** Keep return points on history entries, so direct visits and other tabs stay independent. */
export function HomeReturnProvider({ children }: { children: ReactNode }) {
  const path = usePathname();
  const router = useRouter();
  const previousPath = useRef<string | null>(null);
  const departure = useRef<ReturnSpot | null>(null);
  const pendingReturn = useRef<ReturnSpot | null>(null);
  const popped = useRef(false);
  const [origin, setOrigin] = useState<ReturnSpot | null>(null);

  useEffect(() => {
    const remember = () => {
      const pathname = window.location.pathname;
      if (pathname !== "/" && pathname !== "/work") return;
      const section = Array.from(
        document.querySelectorAll<HTMLElement>("main section[id]"),
      )
        .reverse()
        .find((element) => element.getBoundingClientRect().top <= 1);
      const spot: ReturnSpot = {
        entryKey: browserNavigation()?.currentEntry?.key,
        url:
          window.location.pathname +
          window.location.search +
          window.location.hash,
        y: window.scrollY,
        section: section?.id,
        offset: section ? -section.getBoundingClientRect().top : undefined,
        homeOrigin: pathname === "/work" ? window.history.state?.[originKey] ?? undefined : undefined,
      };
      departure.current = spot;
      window.history.replaceState(
        { ...window.history.state, [spotKey]: spot },
        "",
      );
    };
    const onPop = () => {
      popped.current = window.location.pathname !== previousPath.current;
    };
    document.addEventListener("click", remember, true);
    window.addEventListener("pagehide", remember);
    window.addEventListener("popstate", onPop);
    return () => {
      document.removeEventListener("click", remember, true);
      window.removeEventListener("pagehide", remember);
      window.removeEventListener("popstate", onPop);
    };
  }, []);

  useLayoutEffect(() => {
    const previous = previousPath.current;
    previousPath.current = path;
    const isHistoryVisit = popped.current;
    popped.current = false;
    const existingEntry = previous === null || previous === path || isHistoryVisit;
    const returning = spotPath(pendingReturn.current) === path ? pendingReturn.current : null;
    pendingReturn.current = null;
    let nextOrigin: ReturnSpot | null = null;
    if (path !== "/") {
      if (returning) nextOrigin = returning.homeOrigin ?? null;
      else if (existingEntry) nextOrigin = window.history.state?.[originKey] ?? null;
      else if (previous === "/" || (previous === "/work" && path.startsWith("/work/"))) {
        nextOrigin = departure.current;
      }
    }
    const spot: ReturnSpot | null = returning ?? (existingEntry ? window.history.state?.[spotKey] ?? null : null);
    const canGoBack = existingEntry ? window.history.state?.[backKey] === true : !!nextOrigin && !returning;
    departure.current = spot;
    setOrigin(nextOrigin);
    window.history.replaceState(
      { ...window.history.state, [spotKey]: spot, [originKey]: nextOrigin, [backKey]: canGoBack },
      "",
    );
    if (!spot) return;
    // Next scrolls after committing a route. Restore after that, and accommodate
    // late image/font layout without fighting any new scrolling by the visitor.
    let stopped = false;
    const restore = () => {
      if (stopped) return;
      const section = spot.section
        ? document.getElementById(spot.section)
        : null;
      const y =
        section && spot.offset !== undefined
          ? window.scrollY + section.getBoundingClientRect().top + spot.offset
          : spot.y;
      window.scrollTo({ top: y, behavior: "instant" });
    };
    const observer = new ResizeObserver(restore);
    const stop = () => {
      stopped = true;
      observer.disconnect();
    };
    const frame = requestAnimationFrame(restore);
    observer.observe(document.body);
    const timeout = window.setTimeout(stop, 1500);
    window.addEventListener("wheel", stop, { passive: true });
    window.addEventListener("touchstart", stop, { passive: true });
    window.addEventListener("keydown", stop);
    return () => {
      stop();
      cancelAnimationFrame(frame);
      window.clearTimeout(timeout);
      window.removeEventListener("wheel", stop);
      window.removeEventListener("touchstart", stop);
      window.removeEventListener("keydown", stop);
    };
  }, [path]);

  return (
    <ReturnContext.Provider
      value={{
        origin,
        restore: (spot) => {
          const navigation = browserNavigation();
          const entry = spot.entryKey && navigation?.entries().find(({ key }) => key === spot.entryKey);
          if (entry && navigation?.currentEntry && entry.index < navigation.currentEntry.index) {
            window.history.go(entry.index - navigation.currentEntry.index);
            return;
          }
          // Older browsers can still traverse a known, immediate Home or Work entry.
          if (!navigation && spot === origin && window.history.state?.[backKey] && window.history.length > 1) {
            router.back();
            return;
          }
          pendingReturn.current = spot;
          router.replace(spot.url, { scroll: false });
        },
      }}
    >
      {children}
    </ReturnContext.Provider>
  );
}

function ReturnAnchor({ spot, ...props }: ComponentProps<typeof Link> & { spot?: ReturnSpot | null }) {
  const { restore } = useContext(ReturnContext);
  return (
    <Link
      {...props}
      href={spot?.url ?? props.href}
      onClick={(event) => {
        props.onClick?.(event);
        if (
          !spot ||
          event.defaultPrevented ||
          event.button !== 0 ||
          event.metaKey ||
          event.ctrlKey ||
          event.shiftKey ||
          event.altKey ||
          props.target === "_blank"
        )
          return;
        event.preventDefault();
        restore(spot);
      }}
    />
  );
}

export function HomeLink(props: Omit<ComponentProps<typeof Link>, "href">) {
  const { origin } = useContext(ReturnContext);
  return <ReturnAnchor {...props} href="/" spot={spotPath(origin) === "/" ? origin : origin?.homeOrigin} />;
}

export function ReturnLink({
  className,
  onlyFromHome = false,
}: {
  className?: string;
  onlyFromHome?: boolean;
}) {
  const { origin } = useContext(ReturnContext);
  if (spotPath(origin) === "/") return <HomeLink className={className}>← Back to home</HomeLink>;
  if (onlyFromHome) return null;
  return (
    <ReturnAnchor href="/work" replace className={className} spot={origin}>← Back to work</ReturnAnchor>
  );
}
