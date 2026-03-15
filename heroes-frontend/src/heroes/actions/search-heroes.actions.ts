import { heroeApi } from "../api/heroe.api";
import type { Hero } from "../types/get-heroes.response";

interface Options {
    name?: string;
    team?: string;
    category?: string;
    universe?: string;
    status?: string;
    strength?: number;
}

const URL_IMAGE = import.meta.env.VITE_API_URL

export const searchPageAction = async(options: Options) => {
    const {name, team, category, universe, status, strength} = options;
    if(!name && !team && !category && !universe && !status && !strength) {
        return [];
    }
    const {data} = await heroeApi.get<Hero[]>('/search', {
        params: {
            name,
            team,
            category,
            universe,
            status,
            strength
        }
    })
    const heroes = data.map((heroe) => {
        return {
            ...heroe,
            image: `${URL_IMAGE}images/${heroe.image}`
        }
    })
    return heroes;
}
