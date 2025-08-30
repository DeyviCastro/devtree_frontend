import { Navigate } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { getUser } from "../api/DevTreeAPI";
import { Spinner } from "../components/Spinner";
import { DevTree } from "../components/DevTree";

export default function AppLayout() {

    const { data, isLoading, isError } = useQuery({
        queryFn: getUser, //esto es la peticion 
        queryKey: ['user'], //esto es el nombre de la query e identifica la peticion
        retry: 2, //esto hace para ver cuantas veces se va a intentar hacer la peticion
        refetchOnWindowFocus: false
    })

    if(isLoading) return <Spinner/>
    if(isError) return <Navigate to={'/auth/login'}/>
    
    // console.log(data)


    if(data) return ( //colocalmos el if para ver si el usuario existe o logueado y para no usar el optional chain
        <DevTree data={data}/>
    )
}
