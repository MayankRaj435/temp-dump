import Nav from "@/components/layout/Nav";
import Footer from "@/components/layout/Footer";

export default function AuthLayout({ children }) {
  return (
    <div className="flex min-h-screen flex-col">
      <Nav />
      <main className="flex-1">{children}</main>
      <Footer />
    </div>
  );
}
