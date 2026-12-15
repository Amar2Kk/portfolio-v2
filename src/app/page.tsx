import Link from "next/link";

export default function Home() {
  return (
    <main className="mx-auto flex w-full max-w-3xl flex-1 flex-col justify-center px-6 py-16">
      <h1 className="text-4xl font-semibold tracking-tight">Hi, I&apos;m Ammar.</h1>
      <p className="mt-4 max-w-xl text-lg text-zinc-600 dark:text-zinc-400">
        A short introduction goes here.
      </p>
      <Link href="/projects" className="mt-8 font-medium underline">
        See my projects →
      </Link>
    </main>
  );
}
