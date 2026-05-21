import { useEffect, useState } from "react"
import {useLocation, useParams} from "react-router-dom"

let Cardsdetails=()=>{
    let{id}=useParams()
    let loaction=useLocation()
// let[state,setState]=useState("")
//     let Jan= async ()=>{
//         let sac=await fetch(`https://api.escuelajs.co/api/v1/users/${id}`)
//         let Rak=await sac.json()
//         setState(Rak)
//     }
//     useEffect(()=>{
//         Jan()
//     },[id])
let{img,id1,fee,Course,duration}=loaction.state
    return <>
         {
            loaction ? <div> 
                <img className="h-50 w-50" src={img} alt="" />
                 {/* <h1>{id1}</h1> */}
                 {/* <h1>{name}</h1> */}
                 <h1>{fee}</h1>
                 <h2>{Course}</h2>
                 <h2>{duration}</h2>
                 {/* <h1>hiii</h1> */}
                 </div> :<div class="loader"></div>
        
         }
               </>
        
    


}
export default Cardsdetails