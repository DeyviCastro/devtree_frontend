import type { SocialNetwork, UserHandle } from '../types/index';

type HandleDataProps = {
    data: UserHandle
}

export const HandleData = ({ data }: HandleDataProps) => {

    const linksProfile = JSON.parse(data.links)
    const filtrar: SocialNetwork[] = linksProfile.filter((item: SocialNetwork) => item.enabled === true)

    return (
        <div className='space-y-5 text-white' >
            <p className='text-4xl text-center font-bold'>{data.handle}</p>
            {data.image && <img className='mx-auto max-w-[250px]' src={data.image} />}

            <p className='text-lg text-center'>{data.description}</p>

            <div className='mt-20 flex flex-col gap-6'>
                {filtrar.length === 0
                    ? <p className='text-lg text-center'>No hay links activos</p>
                    :
                    filtrar.map((item: SocialNetwork) => (
                        
                            <a className='bg-white px-5 py-2 flex items-center rounded-lg'
                                href={item.url}
                                key={item.name}
                                target='_blank'
                                rel="noreferrer noopener">
                                <img className='w-12' src={`/social/icon_${item.name}.svg`} alt="" />
                                <p className='text-black capitalize text-lg ml-5'>
                                    Visita mi {item.name}
                                </p>

                            </a>
                        
                    ))
                }
            </div>

        </div>
    )
}
