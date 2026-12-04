"use client";

import { useEffect, useId, useRef, useState, type KeyboardEvent } from "react";
import { AnimatePresence, motion, useReducedMotion, type Variants } from "framer-motion";
import { Magnetic } from "@/components/fx/Magnetic";
import { ArrowUpRightIcon, ChevronDownIcon, DownloadIcon } from "@/components/ui/icons";
import { site } from "@/lib/data/site";

const ease = [0.22, 1, 0.36, 1] as const;

/**
 * "CV" button that drops down the CV PDFs (Professional, Academic, Europass);
 * each opens in a new tab, where the browser's viewer offers the download.
 * desktop: floating panel under the navbar button.
 * mobile:  inline accordion inside the fullscreen menu.
 */
export function CvMenu({ variant = "desktop" }: { variant?: "desktop" | "mobile" }) {
  const [open, setOpen] = useState(false);
  const reduce = useReducedMotion();
  const wrapRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const itemRefs = useRef<(HTMLAnchorElement | null)[]>([]);
  const focusFirst = useRef(false);
  const menuId = useId();
  const mobile = variant === "mobile";

  // Close on outside click
  useEffect(() => {
    if (!open) return;
    const onPointerDown = (e: PointerEvent) => {
      if (!wrapRef.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("pointerdown", onPointerDown);
    return () => document.removeEventListener("pointerdown", onPointerDown);
  }, [open]);

  // Keyboard-opened menus move focus to the first item once it has mounted
  useEffect(() => {
    if (open && focusFirst.current) {
      focusFirst.current = false;
      itemRefs.current[0]?.focus();
    }
  }, [open]);

  const close = (restoreFocus: boolean) => {
    setOpen(false);
    if (restoreFocus) triggerRef.current?.focus();
  };

  const onTriggerKey = (e: KeyboardEvent<HTMLButtonElement>) => {
    if (e.key === "ArrowDown" && !open) {
      e.preventDefault();
      focusFirst.current = true;
      setOpen(true);
    }
  };

  const onMenuKey = (e: KeyboardEvent<HTMLDivElement>) => {
    const items = itemRefs.current.filter(Boolean) as HTMLAnchorElement[];
    const i = items.indexOf(document.activeElement as HTMLAnchorElement);
    if (e.key === "Escape") {
      e.preventDefault();
      close(true);
    } else if (e.key === "ArrowDown" || e.key === "ArrowUp") {
      e.preventDefault();
      const step = e.key === "ArrowDown" ? 1 : -1;
      items[(i + step + items.length) % items.length]?.focus();
    } else if (e.key === "Tab" && !mobile) {
      setOpen(false);
    }
  };

  const panel: Variants = reduce
    ? { hidden: { opacity: 0 }, show: { opacity: 1 }, exit: { opacity: 0 } }
    : mobile
      ? {
          hidden: { opacity: 0, height: 0 },
          show: { opacity: 1, height: "auto", transition: { duration: 0.4, ease, staggerChildren: 0.07, delayChildren: 0.08 } },
          exit: { opacity: 0, height: 0, transition: { duration: 0.25, ease } },
        }
      : {
          hidden: { opacity: 0, y: -10, scale: 0.94, clipPath: "inset(0% 0% 100% 0% round 14px)" },
          show: {
            opacity: 1,
            y: 0,
            scale: 1,
            clipPath: "inset(0% 0% 0% 0% round 14px)",
            transition: { duration: 0.45, ease, staggerChildren: 0.08, delayChildren: 0.1 },
          },
          exit: {
            opacity: 0,
            y: -6,
            scale: 0.97,
            clipPath: "inset(0% 0% 100% 0% round 14px)",
            transition: { duration: 0.22, ease },
          },
        };

  const item: Variants = reduce
    ? { hidden: { opacity: 0 }, show: { opacity: 1 } }
    : {
        hidden: { opacity: 0, x: mobile ? -16 : 14, filter: "blur(4px)" },
        show: { opacity: 1, x: 0, filter: "blur(0px)", transition: { duration: 0.4, ease } },
      };

  const trigger = (
    <button
      ref={triggerRef}
      type="button"
      onClick={() => setOpen((o) => !o)}
      onKeyDown={onTriggerKey}
      aria-haspopup="menu"
      aria-expanded={open}
      aria-controls={menuId}
      className={`flex items-center gap-2 rounded-lg border font-mono text-amber transition-colors hover:bg-ember/10 ${
        open ? "border-ember bg-ember/10" : "border-ember/60"
      } ${mobile ? "mt-4 px-6 py-3 text-base" : "px-4 py-2 text-[13px]"}`}
    >
      <DownloadIcon width={mobile ? 16 : 14} height={mobile ? 16 : 14} />
      CV
      <motion.span
        animate={{ rotate: open ? 180 : 0 }}
        transition={{ duration: reduce ? 0 : 0.3, ease }}
        className="flex"
      >
        <ChevronDownIcon width={mobile ? 16 : 14} height={mobile ? 16 : 14} />
      </motion.span>
    </button>
  );

  return (
    <div ref={wrapRef} className="relative">
      {mobile ? trigger : <Magnetic strength={0.25}>{trigger}</Magnetic>}

      <AnimatePresence>
        {open && (
          <motion.div
            id={menuId}
            role="menu"
            aria-label="CV versions"
            onKeyDown={onMenuKey}
            variants={panel}
            initial="hidden"
            animate="show"
            exit="exit"
            className={
              mobile
                ? "overflow-hidden"
                : "absolute right-0 top-full z-10 mt-3 w-[19rem] origin-top-right overflow-hidden rounded-[14px] border border-line bg-char/95 shadow-[0_24px_60px_-20px_rgba(249,115,22,0.45)]"
            }
          >
            {!mobile && (
              <>
                {/* warm bar that sweeps in along the top edge */}
                <motion.span
                  aria-hidden
                  initial={{ scaleX: reduce ? 1 : 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ duration: 0.6, ease, delay: 0.05 }}
                  className="block h-[2px] origin-left bg-gradient-to-r from-amber via-ember to-copper"
                />
                <motion.p
                  variants={item}
                  aria-hidden
                  className="px-4 pb-1 pt-3 font-mono text-[11px] text-smoke"
                >
                  <span className="text-ember">$</span> ls ./cv
                </motion.p>
              </>
            )}

            <div className={mobile ? "flex flex-col gap-3 pt-4" : "p-2"}>
              {site.cv.map((cv, i) => (
                <motion.a
                  key={cv.id}
                  ref={(el) => {
                    itemRefs.current[i] = el;
                  }}
                  variants={item}
                  role="menuitem"
                  href={cv.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setOpen(false)}
                  className={`group relative flex items-center gap-3 rounded-lg transition-colors hover:bg-ember/10 focus-visible:bg-ember/10 ${
                    mobile ? "border border-line px-4 py-3" : "px-3 py-3"
                  }`}
                >
                  <span className="grid h-10 w-9 shrink-0 place-items-center rounded-md border border-ember/40 bg-coal font-mono text-[9px] font-semibold tracking-wider text-amber transition-colors group-hover:border-ember group-hover:text-ember">
                    PDF
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block font-display text-[15px] font-semibold text-cream">
                      {cv.label}
                    </span>
                    <span className="block truncate font-mono text-[11px] text-stone">{cv.detail}</span>
                  </span>
                  <ArrowUpRightIcon
                    width={16}
                    height={16}
                    className="shrink-0 text-smoke transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-ember"
                  />
                  <span className="sr-only">(opens PDF in a new tab)</span>
                </motion.a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
