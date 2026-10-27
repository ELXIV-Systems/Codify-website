export const dynamic = "force-dynamic";

export default async function TestLoadingPage() {
  await new Promise((resolve) => setTimeout(resolve, 4000)); // ۴ ثانیه صبر

  return (
    <main className="flex min-h-screen items-center justify-center bg-black text-white">
      <p>Loaded.</p>
    </main>
  );
}