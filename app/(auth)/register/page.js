import GoldFrame from "@/components/brand/GoldFrame";
import RegisterForm from "@/components/auth/RegisterForm";
import Link from "next/link";

export const metadata = {
  title: "Register",
};

export default function RegisterPage() {
  return (
    <div className="mx-auto flex min-h-[70vh] max-w-md flex-col justify-center px-4 py-16">
      <h1 className="font-display text-3xl text-magenta text-center">
        Create account
      </h1>
      <GoldFrame className="mt-8">
        <RegisterForm />
        <p className="mt-6 text-center text-sm text-ink/60">
          Already have an account?{" "}
          <Link href="/login" className="text-magenta hover:text-emerald">
            Sign in
          </Link>
        </p>
      </GoldFrame>
    </div>
  );
}
