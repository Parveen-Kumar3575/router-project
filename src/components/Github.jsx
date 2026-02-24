
import {useEffect,useState} from "react"
import { useLoaderData } from "react-router"

export default function Github(){

    // let [data,setData] = useState("")

    // useEffect(()=>{
    //      fetch("https://api.github.com/users/Parveen-Kumar3575")
    //     .then((res) => res.json())
    //     .then((data) => setData(data))
        
    // },[])

    let data = useLoaderData()

    console.log(data)


    return (
        <>
        <div className="p-4 bg-gray-700">
                <h1 className="text-white  text-center text-3xl">Github Followers :  {data.followers} </h1>
                <img src={data.avatar_url} alt="" srcset="" /> 
            </div>

               
        </>
    )
}

export let githubInfoLoader = async() =>{
     const res =  await fetch("https://api.github.com/users/Parveen-Kumar3575")

     return res.json()
    }
                            
