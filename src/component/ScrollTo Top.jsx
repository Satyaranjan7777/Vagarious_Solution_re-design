import { useEffect, useRef } from "react";
import { useLocation } from "react-router-dom";

function ScrollToTop() {
  const { pathname } = useLocation();
  const prev = useRef(pathname);

  useEffect(() => {
    const wasInService = prev.current.startsWith("/service");
    const isInService = pathname.startsWith("/service");

    // If switching between /service tabs, don't scroll
    if (wasInService && isInService) {
      prev.current = pathname;
      return;
    }

    window.scrollTo(0, 0);
    prev.current = pathname;
  }, [pathname]);

  return null;
}

export default ScrollToTop;