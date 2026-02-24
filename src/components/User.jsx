import { useParams } from "react-router"

export default function User(){

    let {userId} = useParams()

    return (
        <>
            <h1 className="text-white bg-gray-800 text-3xl text-center p-4">This is User Id : {userId}</h1>
        </>
    )
}