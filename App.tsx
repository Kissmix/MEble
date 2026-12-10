import { useEffect, useState } from "react";
import { StoreProvider } from "./store";
import { Preloader, Header, Marquee, Footer, Toast, CustomCursor } from "./components/chrome";
import { Hero } from "./components/hero";
import { Catalog } from "./components/catalog";
import { Atelier } from "./components/atelier";
import { ShopRoom, Craft, Reviews, Visit } from "./components/sections";
import { QuickView, SearchPalette, MoodboardDrawer, CartDrawer, Checkout } from "./components/commerce";

function Shell() {
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setLoaded(true), 1200);
    const raf = requestAnimationFrame(() => {
      document.body.style.overflow = "hidden";
    });
    const t2 = setTimeout(() => {
      document.body.style.overflow = "";
    }, 1280);
    return () => {
      clearTimeout(t);
      clearTimeout(t2);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div className="grain min-h-screen" style={{ background: "var(--bg)", color: "var(--ink)" }}>
      <Preloader done={loaded} />
      <CustomCursor />
      <Header />
      <main>
        <Hero />
        <Marquee />
        <Catalog />
        <Atelier />
        <ShopRoom />
        <Craft />
        <Reviews />
        <Visit />
      </main>
      <Footer />
      {/* overlays */}
      <QuickView />
      <SearchPalette />
      <MoodboardDrawer />
      <CartDrawer />
      <Checkout />
      <Toast />
    </div>
  );
}

export default function App() {
  return (
    <StoreProvider>
      <Shell />
    </StoreProvider>
  );
}
