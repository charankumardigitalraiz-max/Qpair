import React, { useState, useEffect } from "react";
import HomePage from "./pages/HomePage";
import PrivacyPage from "./pages/PrivacyPage";
import TermsPage from "./pages/TermsPage";
import RefundPage from "./pages/RefundPage";
import ChildSafetyPage from "./pages/ChildSafetyPage";
import CommunityGuidencePage from "./pages/CommunityGuidence";
import PaymentPage from "./pages/PaymentPage";

export default function App() {
  const [currentPath, setCurrentPath] = useState(window.location.pathname);

  useEffect(() => {
    const handlePopState = () => {
      setCurrentPath(window.location.pathname);
    };
    window.addEventListener("popstate", handlePopState);
    return () => window.removeEventListener("popstate", handlePopState);
  }, []);

  const navigate = (path: string) => {
    window.history.pushState({}, "", path);
    setCurrentPath(path);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  switch (currentPath) {
    case "/privacy":
      return <PrivacyPage />;
    case "/terms":
      return <TermsPage />;
    case "/refund":
      return <RefundPage />;
    case "/child-safety":
      return <ChildSafetyPage />;
    case "/community-guidence":
      return <CommunityGuidencePage />;
    case "/payment":
      return <PaymentPage />;
    default:
      return <HomePage onNavigate={navigate} />;
  }
}



