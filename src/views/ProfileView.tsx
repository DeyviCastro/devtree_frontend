import { useForm } from "react-hook-form";
import { ErrorMessage } from "../components/ErrorMessage";
import { useQueryClient, useMutation } from "@tanstack/react-query"; //sirve para obtener los datos cacheados
import type { ProfileForm, User } from "../types";
import { updateProfile, uploadImage } from "../api/DevTreeAPI";
import { toast } from "sonner";

export default function ProfileView() {


    const queryClient = useQueryClient() //sirve para obtener los datos cacheados
    const data: User = queryClient.getQueryData(['user'])! //los datos obtenidos en appLatouy cacheados


    const { register, handleSubmit, formState: { errors } } = useForm<ProfileForm>({
        defaultValues: {
            handle: data.handle,
            description: data.description
        }
    })


    const updateProfileMutation = useMutation({
        mutationFn: updateProfile,
        onError: (error) => { //esto se ejecuta cuando la peticion falla
            toast.error(error.message)
        },
        onSuccess: (data) => { //esto se ejecuta cuando la peticion es exitosa retorna los datos
            toast.success(data)
            queryClient.invalidateQueries({ queryKey: ['user'] })
        }
    })


    const uploadImageMutation = useMutation({  //esto es para la subida de imagen
        mutationFn: uploadImage,
        onError: (error) => { //esto se ejecuta cuando la peticion falla
            console.log(error)
        },
        onSuccess: (data) => { //esto se ejecuta cuando la peticion es exitosa retorna los datos
            console.log(data)
            queryClient.invalidateQueries({ queryKey: ['user'] })
        }
    })

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {

        if (e.target.files) {
            // console.log(e.target.files[0]) //mostramos la imagen
            uploadImageMutation.mutate(e.target.files[0])
        }
    }


    const handleUserProfileForm = (formData: ProfileForm) => {
        const user:User = queryClient.getQueryData(['user'])!
        user.description = formData.description
        user.handle = formData.handle
        // console.log(user)
        // console.log(formData)
        
        updateProfileMutation.mutate(user)
    }




    return (
        <form
            className="bg-white p-10 rounded-lg space-y-5"
            onSubmit={handleSubmit(handleUserProfileForm)}
        >
            <legend className="text-2xl text-slate-800 text-center">Editar Información</legend>
            <div className="grid grid-cols-1 gap-2">
                <label
                    htmlFor="handle"
                >Handle:</label>
                <input
                    type="text"
                    className="border-none bg-slate-100 rounded-lg p-2"
                    placeholder="handle o Nombre de Usuario"
                    {...register('handle', {
                        required: 'El nombre de usuario es obligatorio'
                    })}
                />
                {errors.handle && (<ErrorMessage>{errors.handle.message}</ErrorMessage>)}
            </div>

            <div className="grid grid-cols-1 gap-2">
                <label
                    htmlFor="description"
                >Descripción:</label>
                <textarea
                    className="border-none bg-slate-100 rounded-lg p-2"
                    placeholder="Tu Descripción"
                    {...register('description', {
                        required: 'La descripcion es obligatorio'
                    })}
                />
                {errors.description && (<ErrorMessage>{errors.description.message}</ErrorMessage>)}
            </div>

            <div className="grid grid-cols-1 gap-2">
                <label
                    htmlFor="handle"
                >Imagen:</label>
                <input
                    id="image"
                    type="file"
                    name="handle"
                    className="border-none bg-slate-100 rounded-lg p-2"
                    accept="image/*"
                    onChange={handleChange}
                />
            </div>

            <input
                type="submit"
                className="bg-cyan-400 p-2 text-lg w-full uppercase text-slate-600 rounded-lg font-bold cursor-pointer"
                value='Guardar Cambios'
            />
        </form>
    )
}
