import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Sobre Nosotros | Next Curso",
  keywords: ["sobre nosotros", "equipo", "historia", "mision", "vision"],
};

export default function AboutPage() {
  return (
    <>
      
      <strong className="text-5xl tems-center justify-center">Nosotros</strong>
      
    </>
  );
}
