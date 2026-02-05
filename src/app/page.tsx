import Image from "next/image";

export default function Home() {
  return (
    <section className="max-w-5xl mx-auto text-center">
      <Image
        src="/picture.png"
        alt="Sania"
        width={160}
        height={160}
        className="rounded-full mx-auto mb-6"
      />

      <h1 className="text-4xl font-bold mb-4">
        Hi, I’m Sania Shafqat 👋
      </h1>

      <p className="text-lg text-gray-600">
        I’m an AI & Web Developer skilled in Next.js, TypeScript, Tailwind CSS
        and modern web technologies. I love building clean, fast and
        user-friendly applications.
        When I'm not coding, I love learning about machine learning, contributing to
        open-source projects, and sharing knowledge with the developer community.
      </p>
    </section>
  );
}
