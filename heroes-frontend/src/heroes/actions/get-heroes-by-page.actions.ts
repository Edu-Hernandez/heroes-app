import { heroeApi } from "../api/heroe.api"
import type { HeroResponse } from "../types/get-heroes.response"
const URL_IMAGE = import.meta.env.VITE_API_URL

export const getHeroesByPageAction = async (
    page: number,
    limit: number = 6,
    category: string = 'all'
): Promise<HeroResponse> => {

    if (isNaN(page)) page = 1;
    if(isNaN(limit)) limit = 6;

    const {data} = await heroeApi.get<HeroResponse>(`/`, {
        params: {
            limit : limit,
            offset : (page - 1) * limit,
            category : category
        }
    })
    const heroes = data.heroes.map((heroe) =>{
        return {
            ...heroe,
            image: `${URL_IMAGE}images/${heroe.image}`
        }
    })
    return {
        ...data,
        heroes: heroes
    }
}