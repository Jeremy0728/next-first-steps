import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contacto | Next Curso",
  keywords: ["contacto", "soporte", "consultas", "brief", "proyecto"],
};

export default function ContactPage() {
  return (
    <>
      <strong className="text-5xl tems-center justify-center">Contactanos</strong>
    </>
  );
}
