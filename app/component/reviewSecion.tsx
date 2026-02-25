"use client"
import type { StaticImageData } from "next/image"
import Image from "next/image"
import { FaStar } from "react-icons/fa";
import image1 from "./image/ChatGPT Image 1 août 2025, 21_06_34.png";
import image2 from "./image/650690.jpg"
import image3 from "./image/diamila.jpeg"
import image4 from "./image/a-professional-portrait-photograph-of-a-_bSnx70-uRHK2vwYS82koXg_k0T9BBSRSbSwpSfyOsfEww.jpeg";
import { MdOutlineMessage } from "react-icons/md";
import {motion} from "framer-motion"
//-------data for review section-------//
type ReviewProps = {
    // Define properties for review items here
    image: StaticImageData,
    name:string,
    role:string,
    review:string,
}
const ReviewItems: ReviewProps[] = [
    {
        image:image1,
        name:"Marie Gomis",
        role:"Courtier d'assurance",
        review:"Safir.a a transformé ma façon de gérer mes contrats. L'interface est intuitive et les alertes automatiques m'ont sauvé la vie à plusieurs reprises!"
    },
    {
        image:image4,
        name:"Fatima Ndiaye",
        role:"Agent immobilier",
        review:"Grâce à Safir.a, je n'ai plus besoin de me souvenir des dates importantes. Tout est automatisé et je peux me concentrer sur mon activité principale."
    },
    {
        image:image3,
        name:"Sophie Martin",
        role:"Consultante en risques",
        review:"La plateforme est extrêmement utile pour suivre les contrats clients. J'ai pu réduire de 50% le temps passé sur la gestion administrative."
    },
    {
        image: image2,
        name:"Nina Diouf",
        role:"Directeur Commercial",
        review:"Les analytics nous permettent de prendre de meilleures décisions stratégiques. Un outil indispensable pour notre croissance."
    }
]
export const ReviewSection = function(){
    return(
        <section className="text-white flex flex-col justify-center items-center mt-10">
           <div className="flex flex-col justify-center items-center gap-2">
             <p className="flex items-center gap-2 p-2 bg-green-900 size-fit rounded-3xl font-semibold text-xl text-green-500"><MdOutlineMessage /> Témoignages</p>
             <h1 className="text-6xl font-bold">Ils nous font confiance</h1>
             <p className="text-sm md:text-base lg:text-lg flex flex-col items-center">Découvrez ce que nos clients disent de leur expérience avec
                <span>Safir.a</span>
             </p>
           </div>
           {/**MApping tout mes donnée ici */}
           <div className="relative w-full overflow-hidden border-y py-4 mt-7 ">
           <motion.div className="flex w-max flex-nowrap gap-5 "
             initial={{x:0}}
             animate={{x: "-50%"}}
             transition={{
                ease:"linear",
                duration:20,
                repeat: Infinity,
             }}
            >
              {[...ReviewItems, ...ReviewItems].map((data, index) => (
                <div key={index} className="flex flex-col gap-2 justify-center w-120 bg-gray-700 p-2 rounded-md" >
                   <main className="flex flex-col gap-2">
                    <p className="text-3xl flex gap-2 text-yellow-300"> <FaStar/> <FaStar/> <FaStar/> <FaStar/> <FaStar/></p>
                    <p className="text-sm md:text-base lg:text-lg">{data.review}</p>
                   </main>
                   <main className="flex items-center gap-2">
                    <Image src={data.image} alt="image" className="w-20 h-20 object-cover rounded-full"/>
                    <div>
                        <p className="text-xl font-semibold">{data.name}</p>
                        <p>{data.role}</p>
                    </div>
                   </main>
                </div>
              ))}
           </motion.div>
           </div>
        </section>
    )
}