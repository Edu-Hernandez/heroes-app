import { heroeApi } from "../api/heroe.api"
import type { Hero } from "../types/get-heroes.response";
const VITE_API_URL = import.meta.env.VITE_API_URL
export const getHeroAction = async (idSlug: string) => {
    const {data} = await heroeApi.get<Hero>(`/${idSlug}`);
    return {
        ...data,
        image: `${VITE_API_URL}images/${data.image}`
    };
}