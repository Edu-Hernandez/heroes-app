import { useQuery } from "@tanstack/react-query"
import { getHeroAction } from "../actions/get-hero"
import type { Hero } from "../types/get-heroes.response"

export const useDetailsHero = (idSlug: string) => {
    return useQuery<Hero>({
        queryKey: ['hero', idSlug],
        queryFn: () => getHeroAction(idSlug),
        staleTime: 1000 * 60 * 5, // 5 minutos
        retry: false,
    })
}