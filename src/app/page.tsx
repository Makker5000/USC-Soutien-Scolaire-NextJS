// import Image from "next/image";

// export default function Home() {
//   return (
//     <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black">
//       <main className="flex min-h-screen w-full max-w-3xl flex-col items-center justify-between py-32 px-16 bg-white dark:bg-black sm:items-start">
//         <Image
//           className="dark:invert"
//           src="/next.svg"
//           alt="Next.js logo"
//           width={100}
//           height={20}
//           priority
//         />
//         <div className="flex flex-col items-center gap-6 text-center sm:items-start sm:text-left">
//           <h1 className="max-w-xs text-3xl font-semibold leading-10 tracking-tight text-black dark:text-zinc-50">
//             To get started, edit the page.tsx file.
//           </h1>
//           <p className="max-w-md text-lg leading-8 text-zinc-600 dark:text-zinc-400">
//             Looking for a starting point or more instructions? Head over to{" "}
//             <a
//               href="https://vercel.com/templates?framework=next.js&utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app"
//               className="font-medium text-zinc-950 dark:text-zinc-50"
//             >
//               Templates
//             </a>{" "}
//             or the{" "}
//             <a
//               href="https://nextjs.org/learn?utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app"
//               className="font-medium text-zinc-950 dark:text-zinc-50"
//             >
//               Learning
//             </a>{" "}
//             center.
//           </p>
//         </div>
//         <div className="flex flex-col gap-4 text-base font-medium sm:flex-row">
//           <a
//             className="flex h-12 w-full items-center justify-center gap-2 rounded-full bg-foreground px-5 text-background transition-colors hover:bg-[#383838] dark:hover:bg-[#ccc] md:w-[158px]"
//             href="https://vercel.com/new?utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app"
//             target="_blank"
//             rel="noopener noreferrer"
//           >
//             <Image
//               className="dark:invert"
//               src="/vercel.svg"
//               alt="Vercel logomark"
//               width={16}
//               height={16}
//             />
//             Deploy Now
//           </a>
//           <a
//             className="flex h-12 w-full items-center justify-center rounded-full border border-solid border-black/[.08] px-5 transition-colors hover:border-transparent hover:bg-black/[.04] dark:border-white/[.145] dark:hover:bg-[#1a1a1a] md:w-[158px]"
//             href="https://nextjs.org/docs?utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app"
//             target="_blank"
//             rel="noopener noreferrer"
//           >
//             Documentation
//           </a>
//         </div>
//       </main>
//     </div>
//   );
// }

 "use client";

import Image from "next/image";
import Link from "next/link";
import * as React from "react";

/**
 * Page d'intro / onboarding correspondant aux frames
 * "Login Page 1" et "Login Page 2" dans Figma.
 *
 * Frame 1 : logo centré seul.
 * Frame 2 : le logo remonte légèrement, le texte + bouton "Continuer" apparaissent.
 *
 * Le clic sur "Continuer" amène ensuite sur /auth/login
 * qui correspond à la "Login Page 3" (formulaire).
 *
 * Logo :
 * Dépose ton fichier de logo dans public/branding/soutien-scolaire-logo.png
 * ou adapte simplement le chemin utilisé dans le composant <Image /> ci‑dessous.
 */

const INTRO_CONTENT_DELAY_MS = 1400;

export default function Home() {
  const [showContent, setShowContent] = React.useState(false);

  React.useEffect(() => {
    const timer = setTimeout(() => {
      setShowContent(true);
    }, INTRO_CONTENT_DELAY_MS);

    return () => clearTimeout(timer);
  }, []);

  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-amber-50">
      {/* Halo / dégradés d'arrière-plan pour rappeler Figma */}
      <div className="pointer-events-none absolute -left-32 -bottom-40 h-72 w-72 rounded-full bg-orange-300/60 blur-3xl" />
      <div className="pointer-events-none absolute -right-36 -top-40 h-80 w-80 rounded-full bg-orange-400/60 blur-3xl" />

      <section className="relative z-10 flex w-full max-w-xl flex-col items-center px-6 text-center sm:px-8">
        {/* Bloc logo – bouge légèrement vers le haut quand le contenu apparaît */}
        <div
          className={`transition-transform duration-700 ease-out ${
            showContent ? "-translate-y-6" : ""
          }`}
        >
          <div className="inline-flex items-center justify-center rounded-[32px] bg-amber-50/60 px-6 py-4 shadow-sm shadow-orange-200/60">
            <Image
              src="/branding/soutien-scolaire-logo.png"
              alt="Logo Soutien Scolaire"
              width={220}
              height={90}
              priority
            />
          </div>
        </div>

        {/* Texte + bouton "Continuer" – apparaissent après un léger délai */}
        <div
          className={`mt-10 max-w-md space-y-6 transition-opacity duration-700 ease-out ${
            showContent ? "opacity-100" : "opacity-0"
          }`}
        >
          <header>
            <h1 className="text-xl font-semibold leading-relaxed text-orange-950 sm:text-2xl">
              Bienvenue sur Soutien Scolaire&nbsp;!
            </h1>
            <p className="mt-3 text-sm text-orange-900/80 sm:text-base">
              On va t&apos;aider à apprendre à ton rythme.
            </p>
          </header>

          <div className="pt-2">
            <Link
              href="/auth/login"
              className="inline-flex w-full items-center justify-center rounded-full bg-linear-to-r from-orange-400 via-orange-500 to-orange-600 px-8 py-3 text-sm font-semibold text-white shadow-lg shadow-orange-300/70 transition hover:from-orange-500 hover:via-orange-600 hover:to-orange-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500 focus-visible:ring-offset-2 focus-visible:ring-offset-amber-50 sm:text-base"
            >
              Continuer
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
