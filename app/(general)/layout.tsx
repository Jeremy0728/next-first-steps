import { Navbar } from "@/components";

export default function GeneralLayout({
 children
}: {
 children: React.ReactNode;
}) {
  return (
    <>
      <Navbar/>
      <main className="flex flex-col items-center justify-center mt-20">
        <span className="lg ">Sobre Nosotros*</span>
        {children}
      </main>
    </>
  );
}
