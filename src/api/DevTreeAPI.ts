import { isAxiosError } from "axios";
import { api } from "../config/axios";
import type { User, UserHandle } from "../types";





export async function getUser() {

    try {
        const { data } = await api.get<User>('/user') //como nos retornara un usuario le ponemos via generic User
        // console.log(data)
        return data //retornamos el usuario obtenido
    } catch (error) {
        if (isAxiosError(error) && error.response) {
            throw new Error(error.response.data.error);

        }
    }
}


export async function updateProfile(formData: User) { //cambiamos el profileForm por User

    try {
        const { data } = await api.patch<string>('/user', formData) //como nos retornara un usuario le ponemos via generic User
        // console.log(data)
        return data //retornamos el usuario obtenido y se retorna en el onsuccess
    } catch (error) {
        if (isAxiosError(error) && error.response) {
            // console.log(error.response.data.error)
            throw new Error(error.response.data.error);

        }
    }
}


export async function uploadImage(file: File) {
    const formData = new FormData(); //generamos para poder subir la imagen
    formData.append('file', file); //colocamos el nombre con el cual el backend lo va a recibir y el archivo

    try {
        const { data } = await api.post('/user/image', formData)
        return data
    } catch (error) {
        if (isAxiosError(error) && error.response) {
            // console.log(error.response.data.error)
            throw new Error(error.response.data.error);

        }
    }
}


export async function getUserByHandle(handle: string) { //cambiamos el profileForm por User

    try {

        const { data } = await api.get<UserHandle>(`/${handle}`) //como nos retornara un usuario le ponemos via generic User
        // console.log(data)
        return data //retornamos el usuario obtenido y se retorna en el onsuccess
    } catch (error) {
        if (isAxiosError(error) && error.response) {
            // console.log(error.response.data.error)
            throw new Error(error.response.data.error);

        }
    }
}



export async function searchByHandle(handle: string) { //cambiamos el profileForm por User

    try {
        const {data} = await api.post<string>('/search', {handle})
        return data

    } catch (error) {
        if (isAxiosError(error) && error.response) {
            // console.log(error.response.data.error)
            throw new Error(error.response.data.error);

        }
    }
}
