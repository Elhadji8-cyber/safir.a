import Image from "next/image"
import photo from "./image/photo.jpg"
export const ImageSection = function(){
    return(
        <div className="flex justify-center">
       <Image src={photo} alt="photo" 
       className="rounded-md shadow-lg w-full h-full md:w-200 md:h-200 lg:w-7xl lg:h-150 object-cover "/>
       </div>
    )
}