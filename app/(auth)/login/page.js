import GoldFrame from "@/components/brand/GoldFrame";
import LoginForm from "@/components/auth/LoginForm";
import Link from "next/link";

export const metadata = {
  title: "Sign in",
};

export default async function LoginPage({ searchParams }) {
  const params = await searchParams;
  return (
    <div className="mx-auto flex min-h-[70vh] max-w-md flex-col justify-center px-4 py-16">
      <h1 className="font-display text-3xl text-magenta text-center">Sign in</h1>
      <GoldFrame className="mt-8">
        {params?.message && (
          <p className="mb-4 text-sm text-emerald">{params.message}</p>
        )}
        <LoginForm redirect={params?.redirect || "/account"} />
        <p className="mt-6 text-center text-sm text-ink/60">
          No account?{" "}
          <Link href="/register" className="text-magenta hover:text-emerald">
            Register
          </Link>
        </p>
      </GoldFrame>
    </div>
  );
}
