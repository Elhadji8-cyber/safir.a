import Link from "next/link";

export default function NavActions() {
  return (
    <div className="hidden lg:flex gap-3 w-130">
      <Link href="" className="btn-outline px-8  py-2 bg-black  rounded-md text-white">
        Se connecter
      </Link>
      <Link href="" className="btn-primary px-8 py-2 border border-gray-700 text-black rounded-md hover:text-green-500 transition-all duration-300">
        Essai gratuit
      </Link>
    </div>
  );
}