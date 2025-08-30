import axios from "axios";

export const api = axios.create({
    baseURL: import.meta.env.VITE_API_URL
})

api.interceptors.request.use((config) => { //usamos el in

    const token = localStorage.getItem('AUTH_TOKEN') //obtenemos el token
    if(token){
        config.headers.Authorization = `Bearer ${token}` 
    }
    return config
})


//!no se uso de esta manera debido a que haremos esta misma acccion muchas veces y usamos los interceptors

    // const token = localStorage.getItem('AUTH_TOKEN') //obtenemos el token

    //     try {
    //         const {data} = await api.get('/user',{
    //             headers: { //añadimos la cabecera con el token
    //                 Authorization: `Bearer ${token}`
    //             }
    //         })