    import { useEffect, useState } from "react"
import { Link } from "react-router-dom"

    let Cards=()=>{
        let[state,setState]=useState([])
    let c=async ()=>{
        const d=await fetch("/Course.json")
        const result=await d.json()
    
        setState(result);
        console.log(result);
    }
    useEffect(()=>{
        c()
    },[])
        return <>
        <div className="grid grid-cols-6 gap-5 w-full bg-[skyblue]">
        {
            state?.map((e)=>{
                let{id,img}=e
                return <>
                <div className="flex flex-col gap-2 justify-center items-center h-40 rounded drop-shadow-2xl bg-white overflow-hidden">
            <img src={img}  className="h-30 w-30  transform hover:rotate-12 transition duration-500 rounded-[100px] " alt="" />
        <Link to={`/CardsDetails/${id}`} state={e}><h1 className="text-[white] w-30 rounded-2xl text-center bg-[#FF6584] w-30">ViewMore</h1></Link> 
            </div>
                </>
            })
        }
        </div>
        </>
    }
    export default Cards