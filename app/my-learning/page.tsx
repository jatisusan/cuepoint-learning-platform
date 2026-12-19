import { auth } from "@clerk/nextjs/server";

export default async function MyLearningPage() {
  await auth.protect();

  return (
    <main className="mx-auto min-h-screen max-w-[1200px] px-5 py-16 sm:px-8">
      <h1 className="font-display text-heading-1 text-neutral-900">My Learning</h1>
      <p className="mt-3 text-body text-neutral-700">
        Your learning activity will appear here.
      </p>
    </main>
  );
}
