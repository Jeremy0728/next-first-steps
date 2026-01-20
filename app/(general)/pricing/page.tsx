import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Precios | Next Curso",
  keywords: ["precios", "planes", "tarifas", "suscripcion", "paquetes"],
};

export default function PricingPage() {
  return (
    <>
      <strong className="text-5xl">Pricing</strong>
    </>
  );
}
