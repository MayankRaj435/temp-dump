import Nav from "@/components/layout/Nav";
import Footer from "@/components/layout/Footer";
import PageTransition from "@/components/layout/PageTransition";
import PaisleyWatermark from "@/components/brand/PaisleyWatermark";

export default function SiteLayout({ children }) {
  return (
    <>
      <PaisleyWatermark />
      <div className="relative z-10 flex min-h-screen flex-col">
        <Nav />
        <PageTransition>
          <main className="flex-1">{children}</main>
        </PageTransition>
        <Footer />
      </div>
    </>
  );
}
