import { useEffect, useState } from "react"
import { social } from "../data/social"
import { DevtreeInput } from "../components/DevtreeInput"
import { isVAlidURL } from "../utils"
import { toast } from "sonner"
import { useMutation, useQueryClient } from "@tanstack/react-query"
import { updateProfile } from "../api/DevTreeAPI"
import type { SocialNetwork, User } from "../types"


export const LinkTreeView = () => {

  const [devTreeLinks, setDevTreeLinks] = useState(social)
  // console.log(devTreeLinks)

  const quweryCLient = useQueryClient()
  const user: User = quweryCLient.getQueryData(['user'])!
  // console.log(user)
  const { mutate } = useMutation({
    mutationFn: updateProfile,
    onError: (error) => { //esto se ejecuta cuando la peticion falla
      toast.error(error.message)
    },
    onSuccess: () => { //esto se ejecuta cuando la peticion es exitosa retorna los datos
      toast.success('actualizado correctamente')
    }
  })

  useEffect(() => {
    const updateData = devTreeLinks.map((item) => {
      const userLink = JSON.parse(user.links).find((link: SocialNetwork) => link.name === item.name)
      if (userLink) {
        return { ...item, url: userLink.url, enabled: userLink.enabled }
      }
      return item
    })
    // console.log(devTreeLinks)
    // console.log()
    setDevTreeLinks(updateData)

  }, [])



  const handleUrlChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    // console.log("Escribiendo....")


    const updateLinks = devTreeLinks.map((link) => link.name === e.target.name ? { ...link, url: e.target.value } : link)
    setDevTreeLinks(updateLinks)

  }

  const links: SocialNetwork[] = JSON.parse(user.links)

  const handleEnableLinks = (socialNetwork: string) => {
    // console.log("Cambiamos el estado de los links")
    const updateToogle = devTreeLinks.map((link) => {
      if (link.name === socialNetwork) {
        if (isVAlidURL(link.url)) {
          return { ...link, enabled: !link.enabled }
        } else {
          toast.error("La URL no es valida")
        }
      }
      return link
    })
    setDevTreeLinks(updateToogle)


    let updatedItems:SocialNetwork[]=[]

    // console.log(socialNetwork)
    const selectSocialNetwork = updateToogle.find((item) => item.name === socialNetwork)
    // console.log(selectSocialNetwork)
    if (selectSocialNetwork?.enabled) {
      // console.log('Link habilitado', selectSocialNetwork)
      // console.log(links.length)
      const id = links.filter(link => link.id > 0).length + 1

      if(links.some(link => link.name === socialNetwork)) {
        // console.log('Ya existe')
        updatedItems = links.map((link) => {
          if (link.name === socialNetwork) {
            return {
              ...link,
              id: id,
              enabled: true
            }
          } else {
            return link
          }
        })

      } else {
        const newItem = {
          ...selectSocialNetwork,
          id: links.length + 1
        }
        updatedItems = [...links, newItem]
      }
      // console.log(newItem)
    } else {
      const indexToUpdate = links.findIndex((link) => link.name === socialNetwork)
      updatedItems = links.map((link) => {
        if (link.name === socialNetwork) {
          return {
            ...link,
            id: 0,
            enabled: false
          }
        } else if (link.id > indexToUpdate && (indexToUpdate !== 0 && link.id === 1))  {
          return {
            ...link,
            id: link.id - 1
          }

        } else {
          return link
        }
      })
    }



    //Almacena en la base de datos
    quweryCLient.setQueryData(['user'], (prevData: User) => {
      return {
        ...prevData,
        links: JSON.stringify(updatedItems)
      }
    })
  }


  return (
    <>
      <div className="space-y-5">
        {
          devTreeLinks.map((link) => (
            <DevtreeInput
              key={link.name}
              link={link}
              handleUrlChange={handleUrlChange}
              handleEnableLinks={handleEnableLinks}
            />
          ))
        }

        <button className="bg-cyan-400 p-2 text-slate-800 w-full uppercase font-black text-xs rounded-lg cursor-pointer"
          onClick={() => mutate(quweryCLient.getQueryData(['user'])!)}
        >Guardar cambios</button>
      </div>
    </>
  )
}
