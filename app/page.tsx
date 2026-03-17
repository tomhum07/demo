import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <main className="p-8 flex flex-col items-start gap-4">
      <h1>Home Page</h1>
      <Image src="/next.svg" alt="Next.js logo" width={180} height={38} priority />
      <Link
        href="/sum"
        className="bg-blue-500 hover:bg-blue-600 active:bg-blue-700 text-white font-semibold rounded-lg px-4 py-2 transition"
      >
        Sum
      </Link>
    </main>
  );
}
