import Link from "next/link";

export default function MobileMenu() {
  return (
    <div className="mt-4 flex flex-col gap-4 text-white">
      <li> <Link href="/">Fonctionnalités</Link></li>
        <li> <Link href="">Témoignages</Link></li>
        <li> <Link href="/">Tarifs</Link></li>
        <li> <Link href="/">Contact</Link></li>
    </div>
  );
}