import { useEffect, useState } from "react";
import { useLang } from "../i18n/LangContext.tsx";
import { ui } from "../i18n/ui.ts";
import Icon from "./ui/Icon.tsx";

/** Small gold button that appears after scrolling down and returns to the top. */
export default function BackToTop() {
  const { t } = useLang();
  const [show, setShow] = useState(false);

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 600);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (!show) return null;
  return (
    <button type="button" className="to-top" aria-label={t(ui.backToTop)} title={t(ui.backToTop)} onClick={() => window.scrollTo({ top: 0 })}>
      <Icon name="up" />
    </button>
  );
}
