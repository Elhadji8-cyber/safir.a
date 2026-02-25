export const TransformSection = function(){
    return(
        <section className="text-white flex flex-col justify-center items-center mt-10 min-h-80">
         <div className="flex flex-col justify-center items-center gap-3 bg-green-900 p-2 rounded-md">
            <h3 className="text-6xl font-bold">Prêt à transformer votre activité ?</h3>
            <p className="text-sm md:text-base lg:text-xl flex flex-col items-center">Rejoignez des centaines de courtiers qui ont déjà optimisé leur gestion
                <span>avec Safir.a</span>
            </p>
            <button className="px-6 py-3 bg-black rounded-md hover:bg-gray-900 transition-all duration-300">Essayer gratuitement</button>
        </div>   
        </section>
    )
}