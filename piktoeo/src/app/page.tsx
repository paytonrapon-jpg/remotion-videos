import Link from "next/link";

const etapes = [
  { titre: "Envoie 3 à 10 selfies", texte: "Des photos nettes de ton visage, prises avec ton téléphone." },
  { titre: "Choisis ton style", texte: "Soirée, voyage, café, sport, pro… Tu choisis l'ambiance." },
  { titre: "Reçois ton pack", texte: "Tes photos réalistes arrivent en quelques minutes, prêtes à publier." },
];

const inclus = [
  "40 photos par mois",
  "Tous les styles",
  "Formats Instagram et TikTok",
  "Résiliable en 1 clic",
];

const questions = [
  {
    q: "Est-ce que les photos me ressemblent vraiment ?",
    r: "Oui. L'IA s'appuie sur tes selfies pour garder ton visage. Plus tes selfies sont nets et variés, plus le résultat est fidèle.",
  },
  {
    q: "Que deviennent mes selfies ?",
    r: "Ils servent uniquement à créer tes photos. Tu peux les supprimer à tout moment depuis ton compte.",
  },
  {
    q: "Je peux arrêter quand je veux ?",
    r: "Oui. L'abonnement est sans engagement. Tu résilies en 1 clic depuis ton compte.",
  },
  {
    q: "Je peux créer des photos d'une autre personne ?",
    r: "Non. Tu ne peux utiliser que ton propre visage. C'est une règle de Piktoéo.",
  },
];

const styles = ["Soirée", "Voyage", "Café", "Sport", "Pro", "Plage"];

function BoutonPrincipal({ className = "" }: { className?: string }) {
  return (
    <Link
      href="#prix"
      className={`inline-flex w-full items-center justify-center rounded-full bg-accent px-6 py-4 text-base font-semibold text-white hover:bg-accent-dark sm:w-auto ${className}`}
    >
      Créer mon pack de photos
    </Link>
  );
}

export default function Accueil() {
  return (
    <>
      <header className="sticky top-0 z-10 border-b border-neutral-200 bg-white/90 backdrop-blur">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-3">
          <span className="text-lg font-bold">Piktoéo</span>
          <Link
            href="#prix"
            className="rounded-full bg-accent px-4 py-2 text-sm font-semibold text-white hover:bg-accent-dark"
          >
            Commencer
          </Link>
        </div>
      </header>

      <main>
        {/* Titre */}
        <section className="mx-auto max-w-5xl px-4 pt-10 pb-12 text-center sm:pt-16">
          <h1 className="text-3xl font-bold leading-tight tracking-tight sm:text-5xl">
            Ton pack de photos prêtes à publier, en quelques minutes.
          </h1>
          <p className="mx-auto mt-4 max-w-xl text-lg text-neutral-600">
            Tu envoies quelques selfies. Piktoéo crée des photos réalistes de toi, pensées pour attirer
            l&apos;œil sur Instagram et TikTok.
          </p>
          <div className="mt-8">
            <BoutonPrincipal />
            <p className="mt-3 text-sm text-neutral-500">9,99 € par mois · Sans engagement</p>
          </div>

          <div className="mt-10 grid grid-cols-3 gap-2 sm:gap-4">
            {styles.map((s) => (
              <div
                key={s}
                className="flex aspect-[4/5] items-end rounded-2xl bg-gradient-to-br from-neutral-100 to-neutral-200 p-2"
              >
                <span className="rounded-full bg-white px-2 py-1 text-xs font-medium">{s}</span>
              </div>
            ))}
          </div>
        </section>

        {/* Comment ça marche */}
        <section className="bg-neutral-50 py-12">
          <div className="mx-auto max-w-5xl px-4">
            <h2 className="text-center text-2xl font-bold sm:text-3xl">Comment ça marche</h2>
            <ol className="mt-8 grid gap-4 sm:grid-cols-3">
              {etapes.map((e, i) => (
                <li key={e.titre} className="rounded-2xl bg-white p-5 shadow-sm">
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-accent text-sm font-bold text-white">
                    {i + 1}
                  </span>
                  <h3 className="mt-3 font-semibold">{e.titre}</h3>
                  <p className="mt-1 text-neutral-600">{e.texte}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Prix */}
        <section id="prix" className="scroll-mt-16 py-12">
          <div className="mx-auto max-w-md px-4">
            <h2 className="text-center text-2xl font-bold sm:text-3xl">Un seul prix, tout compris</h2>
            <div className="mt-8 rounded-3xl border-2 border-accent p-6">
              <p className="font-semibold">Piktoéo</p>
              <p className="mt-2">
                <span className="text-4xl font-bold">9,99 €</span>
                <span className="text-neutral-600"> / mois</span>
              </p>
              <ul className="mt-6 space-y-3">
                {inclus.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <span className="font-bold text-accent" aria-hidden>
                      ✓
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
              <BoutonPrincipal className="mt-6 sm:w-full" />
            </div>
          </div>
        </section>

        {/* Questions fréquentes */}
        <section className="bg-neutral-50 py-12">
          <div className="mx-auto max-w-2xl px-4">
            <h2 className="text-center text-2xl font-bold sm:text-3xl">Questions fréquentes</h2>
            <div className="mt-8 space-y-3">
              {questions.map((f) => (
                <details key={f.q} className="group rounded-2xl bg-white p-5 shadow-sm">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold">
                    {f.q}
                    <span className="text-accent transition group-open:rotate-45" aria-hidden>
                      +
                    </span>
                  </summary>
                  <p className="mt-3 text-neutral-600">{f.r}</p>
                </details>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-neutral-200 py-8">
        <div className="mx-auto flex max-w-5xl flex-col items-center gap-3 px-4 text-sm text-neutral-600 sm:flex-row sm:justify-between">
          <span>© {new Date().getFullYear()} Piktoéo</span>
          <nav className="flex gap-6">
            <Link href="/mentions-legales" className="hover:text-accent">
              Mentions légales
            </Link>
            <Link href="/remboursement" className="hover:text-accent">
              Conditions de remboursement
            </Link>
          </nav>
        </div>
      </footer>
    </>
  );
}
