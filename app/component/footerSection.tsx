import Link from "next/link"
export const FooterSection = function(){
    return(
        <section className="text-white flex flex-col justify-center items-center p-3 mt-5 w-full  bg-gray-700">
            <div className="flex flex-col lg:flex-row border-b border-green-500 justify-evenly w-full items-center gap-5 mb-2">
                <main className="flex flex-col gap-3">
                    <h3 className="text-3xl font-bold font-mono">Safir.a</h3>
                    <p className="w-80 text-sm md:text-base lg:text-lg">
                        La plateforme d&apos;automatisation qui révolutionne la gestion d'assurance pour les courtiers professionnels.
                    </p>
                </main>

                <main className="flex flex-col gap-3">
                    <h3 className="text-3xl font-bold">Produit</h3>
                    <Link href="#" className="hover:text-green-500 transition-all duration-300">Fonctionnalités</Link>
                    <Link href="#" className="hover:text-green-500 transition-all duration-300">Tarifs</Link>
                    <Link href="#" className="hover:text-green-500 transition-all duration-300">Sécurité</Link>
                    <Link href="#" className="hover:text-green-500 transition-all duration-300">Intégrations</Link>
                </main>

                <main className="flex flex-col gap-3">
                    <h3 className="text-3xl font-bold">Entreprise</h3>
                    <Link href="#" className="hover:text-green-500 transition-all duration-300">À propos</Link>
                    <Link href="#" className="hover:text-green-500 transition-all duration-300">Blog</Link>
                    <Link href="#" className="hover:text-green-500 transition-all duration-300">Carriéres</Link>
                    <Link href="#" className="hover:text-green-500 transition-all duration-300">Contact</Link>
                </main>
                <main className="flex flex-col gap-3">
                    <h3 className="text-3xl font-bold">Support</h3>
                    <Link href="#" className="hover:text-green-500 transition-all duration-300">Centre d'aide</Link>
                    <Link href="#" className="hover:text-green-500 transition-all duration-300">Documentation</Link>
                    <Link href="#" className="hover:text-green-500 transition-all duration-300">API</Link>
                    <Link href="#" className="hover:text-green-500 transition-all duration-300">Statut</Link>
                </main>
            </div>
            <div className="flex justify-between w-full mt-4 p-2">
                <main>
                  <p>© 2025 Safir.a Tous droits réservés.</p>  
                </main>
                <main>
                    <span>
                        <Link href="#" className="hover:text-green-500 transition-all duration-300"></Link>
                        <Link href="#" className="hover:text-green-500 transition-all duration-300"></Link>
                        <Link href="#" className="hover:text-green-500 transition-all duration-300"></Link>
                        <Link href="#" className="hover:text-green-500 transition-all duration-300"></Link>
                    </span>
                    <p>Design & Build by: <Link href=" #" className="hover:text-green-500 transition-all hover:text-uderline duration-300">Elhadji</Link></p>
                </main>
            </div>
        </section>
    )
}