import type { IconType } from "react-icons";
import { RiShieldCheckLine } from "react-icons/ri";
import { IoIosNotificationsOutline } from "react-icons/io";
import { RiAccountCircleLine } from "react-icons/ri";
import { BsClipboardData } from "react-icons/bs";
import { FaWhatsapp } from "react-icons/fa";
import { IoDocumentOutline } from "react-icons/io5";
import { CiStar } from "react-icons/ci";
type DataProps = {
    icon: IconType, 
    title:string,
    description: string,
}
const DataItems: DataProps[] = [
    {
        icon:RiShieldCheckLine,
        title: "Gestion Intelligente des Contrats",
        description:"Suivez tous vos contrats d'assurance en temps réel avec des alertes automatiques pour les renouvellements."
    },
    {
        icon:IoIosNotificationsOutline,
        title:"Alertes Automatiques",
        description:"Recevez des notifications pour les contrats expirant dans 15 ou 30 jours. Ne manquez plus jamais un renouvellement."
    },
    {
      icon:RiAccountCircleLine,
      title:"Gestion Clients Simplifiée",
      description:"Centralisez toutes les informations de vos clients et leurs contrats dans une interface intuitive."
    },
    {
      icon:BsClipboardData,
      title:"Analytics Avancés",
      description:"Visualisez vos revenus, pertes et performances avec des graphiques détaillés et des rapports personnalisés."
    },
    {
        icon:FaWhatsapp,
        title:"Communication Multicanal",
        description:"Envoyez des rappels par WhatsApp, email ou SMS directement depuis la plateforme."
    },
    {
        icon:IoDocumentOutline,
        title:"Documents Centralisés",
        description:"Stockez et gérez tous les documents clients de manière sécurisée et accessible."
    }
]
export const FonctionSection = function(){
    return(
        <section className="text-white flex flex-col justify-center items-center mt-10 ">
            <div className="flex flex-col justify-center items-center gap-3 ">
                <p className="flex items-center gap-2  p-2 bg-green-950 text-green-500 rounded-3xl size-fit
                text-xl font-semibold"><CiStar /> Fonctionnalités</p>
                <h2 className="text-5xl font-bold">Tout ce dont vous avez besoin</h2>
                <p className="flex flex-col items-center mt-2">Une suite complète d'outils pour gérer efficacement votre activité de <span>courtage</span> </p>
            </div>
            <div className="grid grid-cols-3">
            {DataItems.map((data, index) => (
                <div key={index}
                className="p-4 m-4 bg-gray-800 rounded-lg shadow-lg flex flex-col justify-center gap-3 w-110 border boder-gray-900
                 hover:border-green-500 transition-all hover:shadow-md duration-300"
                 >
                 {(() => {
                const Icons = data.icon;
                return <Icons className="text-6xl text-green-500 bg-green-900 p-2 rounded-md"/>
                 })()}
                <h3 className="text-2xl md:text-3xl lg:text-2xl font-bold">{data.title}</h3>
                <p>{data.description}</p>
                </div>
            ))}  
            </div>
        </section>
    )
}