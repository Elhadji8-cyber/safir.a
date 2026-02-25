import { IoMdCheckmark } from "react-icons/io";
import { MdOutlinePayments } from "react-icons/md";
export const TarifSection = function(){
      return(
        <section className="flex flex-col justify-center items-center text-white min-h-screen mt-15">
            <div className="flex flex-col justify-center items-center gap-2">
                <p className="flex items-center gap-2 text-xl font-semibold bg-green-900 text-green-500 py-1 px-6 rounded-3xl"><MdOutlinePayments />Tarif</p>
                <h3 className="text-6xl font-bold">Des prix transparents et flexibles</h3>
                <p className="flex flex-col items-center text-sm md:text-base lg:text-lg mt-3">Choisissez le plan qui correspond à vos besoins. Changez à tout
                    <span>moment</span>
                </p>
            </div>
            <article className="flex justify-evenly items-center gap-10 h-full mt-5">
           <div className="bg-gray-900 p-2 h-full flex flex-col justify-evenly rounded-md mt-5 border shadow-xl border-green-500">
             <h4 className="text-3xl font-bold">Plan basic</h4>
             <p className="text-sm md:text-base lg:text-xl">Parfait pour débutant</p>
             <main className="flex items-center gap-2">
             <h3 className="text-5xl font-bold">9.999 CFA</h3>
             <p className="text-sm md:text-base lg:text-lg font-semibold">/mois</p>
             </main>
             <button className="text-center w-full py-3 rounded-md mt-3 bg-green-500">Commencer</button>
             <main className="flex flex-col justify-evenly p-3 h-full">
                <p className="text-sm md:text-base lg:text-xl flex items-center gap-2"><IoMdCheckmark className="text-green-500"/>Jusqu'à 100 contrats</p>
                <p className="text-sm md:text-base lg:text-xl flex items-center gap-2"><IoMdCheckmark className="text-green-500"/>Alertes automatiques</p>
                <p className="text-sm md:text-base lg:text-xl flex items-center gap-2"><IoMdCheckmark className="text-green-500"/>Gestion des clients basique</p>
                <p className="text-sm md:text-base lg:text-xl flex items-center gap-2"><IoMdCheckmark className="text-green-500"/>Courriel d'assistance</p>
                <p className="text-sm md:text-base lg:text-xl flex items-center gap-2"><IoMdCheckmark className="text-green-500"/>Rapports mensuels</p>
             </main>
           </div>

           <div className="bg-gray-900 p-2 h-full flex flex-col justify-evenly rounded-md border-2 border-green-500 shadow-md shadow-green-500">
            <h5 className="text-xl font-semibold p-1 bg-green-500 size-fit rounded-3xl">Populaire</h5>
            <h3 className="text-3xl font-bold">Professionnel</h3>
            <p className="text-sm md:text-base lg:text-xl">Pour les courtisans établis</p>
            <main className="flex items-center gap-2">
                <h3 className="text-5xl font-bold">10.999 CFA</h3>
                <p className="text-sm md:text-base lg:text-xl">/mois</p>
            </main>
            <button className="text-center w-full py-3  rounded-md mt-3 bg-green-500">Commencer</button>
            <main className="flex flex-col justify-evenly py-3 h-full">
                <p className="text-sm md:text-base lg:text-xl flex items-center gap-2"><IoMdCheckmark className="text-green-500"/>Contrats illimités</p>
                <p className="text-sm md:text-base lg:text-xl flex items-center gap-2"><IoMdCheckmark className="text-green-500"/>Alertes multicanal</p>
                <p className="text-sm md:text-base lg:text-xl flex items-center gap-2"><IoMdCheckmark className="text-green-500"/>Analyses avancées</p>
                <p className="text-sm md:text-base lg:text-xl flex items-center gap-2"><IoMdCheckmark className="text-green-500"/>Assistance prioritaire 24h/24 et 7j/7</p>
                <p className="text-sm md:text-base lg:text-xl flex items-center gap-2"><IoMdCheckmark className="text-green-500"/>Rapports personnalisés</p>
                <p className="text-sm md:text-base lg:text-xl flex items-center gap-2"><IoMdCheckmark className="text-green-500"/>accès API</p>
                <p className="text-sm md:text-base lg:text-xl flex items-center gap-2"><IoMdCheckmark className="text-green-500"/>La formation comprend</p>
            </main>
           </div>

           <div className="bg-gray-900 p-2 h-full flex flex-col justify-evenly rounded-md mt-5 border border-green-500 shadow-xl">
            <h3 className="text-3xl font-bold">Entreprise</h3>
            <p className="text-sm md:text-base lg:text-xl">Pour les grandes entreprises</p>
            <main className="flex items-center gap-2">
            <h3 className="text-5xl font-bold">15.999 CFA</h3>
            <p className="text-sm md:text-base lg:text-xl">/mois</p>
            </main>
            <button className="text-center w-full py-3  rounded-md mt-3 bg-green-500">Commencer</button>
            <main className="flex flex-col justify-evenly p-3 h-full">
                <p className="text-sm md:text-base lg:text-xl flex items-center gap-2"><IoMdCheckmark className="text-green-500"/>Tout du plan Professionnel</p>
                <p className="text-sm md:text-base lg:text-xl flex items-center gap-2"><IoMdCheckmark className="text-green-500"/>Comptes utilisateurs illimités</p>
                <p className="text-sm md:text-base lg:text-xl flex items-center gap-2"><IoMdCheckmark className="text-green-500"/>Intégrations personnalisées</p>
                <p className="text-sm md:text-base lg:text-xl flex items-center gap-2"><IoMdCheckmark className="text-green-500"/>Gestionnaire de compte dédié</p>
                <p className="text-sm md:text-base lg:text-xl flex items-center gap-2"><IoMdCheckmark className="text-green-500"/>Garantie SLA</p>
                <p className="text-sm md:text-base lg:text-xl flex items-center gap-2"><IoMdCheckmark className="text-green-500"/>Formations sur site</p>
            </main>
           </div>
        </article>
        </section>
      )
}