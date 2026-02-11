import type { Metadata } from "next";
import Image from "next/image";
import LoginForm from "@/components/auth/LoginForm";

export const metadata: Metadata = {
  title: "Se connecter | Soutien Scolaire",
  description: "Connectez-vous à votre espace Soutien Scolaire.",
};

export default function LoginPage() {
  return (
    <main className="min-h-screen bg-amber-50">
      <div className="relative flex min-h-screen items-center justify-center px-4 py-10 sm:px-6 lg:px-8">
        {/* Halo / formes orangées sur les côtés */}
        <div className="pointer-events-none absolute -left-40 -bottom-48 h-80 w-80 rounded-full bg-orange-300/50 blur-3xl" />
        <div className="pointer-events-none absolute -right-40 -top-52 h-96 w-96 rounded-full bg-orange-400/50 blur-3xl" />

        <section className="relative z-10 w-full max-w-lg rounded-[40px] bg-amber-50/80 px-6 py-8 shadow-[0_24px_60px_rgba(248,153,61,0.28)] sm:px-10 sm:py-10">
          <header className="mb-8 flex flex-col items-center text-center">
            <div className="inline-flex items-center justify-center rounded-[32px] bg-amber-50/80 px-6 py-4 shadow-sm shadow-orange-200/60">
              <Image
                src="/branding/soutien-scolaire-logo.png"
                alt="Logo Soutien Scolaire"
                width={190}
                height={80}
                priority
              />
            </div>

            <h1 className="mt-8 text-2xl font-semibold text-orange-950 sm:text-3xl">
              Se connecter
            </h1>
          </header>

          {/* Le composant LoginForm gère la structure du formulaire et
              est déjà prêt pour une intégration Supabase via la prop onSubmit. */}
          <LoginForm />

          <footer className="mt-8 text-center text-xs text-orange-900/80">
            <p>
              En continuant, tu acceptes nos{" "}
              <a
                href="#"
                className="font-semibold text-orange-700 underline underline-offset-2 hover:text-orange-800"
              >
                conditions d&apos;utilisation
              </a>{" "}
              et notre{" "}
              <a
                href="#"
                className="font-semibold text-orange-700 underline underline-offset-2 hover:text-orange-800"
              >
                politique de confidentialité
              </a>
              .
            </p>
          </footer>
        </section>
      </div>
    </main>
  );
}