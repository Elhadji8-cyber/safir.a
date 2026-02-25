//------landing page component----------
import { TbCheck } from "react-icons/tb";
export const LandingPage = function(){
    return(
        <section className="flex flex-col text-white justify-center items-center min-h-screen gap-2 mt-10  ">
            <div className="text-sm md:text-lg lg:text-xl font-medium p-2 bg-green-900 text-green-500 rounded-2xl">
                Plateform D&apos;automatisation N°1 pour Courtiers & Assurance
                </div>
            <div className="flex flex-col items-center text-3xl md:text-5xl lg:text-7xl font-bold mt-2">
                <h1>Gérez vos contrats</h1>
                <h1>d'assurance en toute</h1>
                <h1 className="text-green-500">simplicité</h1>
            </div>
            <div className=" flex flex-col justify-center items-center text-center text-sm md:text-base lg:text-lg font-medium gap-1 max-w-2xl mt-2">
                <p>Safir.a est la plateforme tout-en-un qui automatise la gestion de vos</p>
                <p>contrats, optimise vos renouvellements et booste votre productivité. Rejoignez</p>
                <p>plus de 500 courtiers & assurance qui nous font confiance .</p>
            </div>
            <div className="flex flex-col justify-center items-center">
                <main className="flex gap-4 mt-4 mb-4">
                <button className="px-6 py-2 bg-green-500 rounded-md">Démarrer gratuitement</button>
                <button className="px-6 py-2 bg-neutral-900 rounded-md">Voire la démo</button>
                </main>
                <main className="flex justify-center items-center gap-3 text-sm md:text-base lg:text-lg">
                    <p className="flex items-center"><TbCheck className="text-green-500"/>Essai gratuit 14 jours</p>
                    <p className="flex items-center"><TbCheck className="text-green-500"/>Sans carte bancaire</p>
                    <p className="flex items-center"><TbCheck className="text-green-500"/>Support 24/7</p>
                </main>
            </div>
        </section>
    )
}