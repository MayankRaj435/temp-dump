import Link from "next/link";
import { Button } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-cream px-4 text-center">
      <h1 className="font-display text-5xl text-magenta">404</h1>
      <p className="mt-4 text-ink/70">This page has flown with the peacock.</p>
      <Button href="/" className="mt-8">
        Return home
      </Button>
    </div>
  );
}
