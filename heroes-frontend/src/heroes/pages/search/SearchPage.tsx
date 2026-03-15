import { CustomJumpButton } from "@/components/custom/CustomJumButton"
import { HeroStats } from "@/heroes/components/HeroStats"
import { SearchControls } from "./ui/SearchControls"
import { CustomBreadCrumbs } from "@/components/custom/CustomBreadCrumbs"
import { HeroGrid } from "@/heroes/components/HeroGrid"
import { useQuery } from "@tanstack/react-query"
import { searchPageAction } from "@/heroes/actions/search-heroes.actions"
import type { Hero } from "@/heroes/types/get-heroes.response"
import { useSearchParams } from "react-router"

export const SearchPage = () => {
  
  //TODO: useQuery para buscar los heroes

  const [searchParams] = useSearchParams()

  const name = searchParams.get('name') ?? '';
  const strength = Number(searchParams.get('strength') ?? undefined);

  const { data: heroes } = useQuery<Hero[]>({
    queryKey: ['search', { name, strength }],
    queryFn: () => searchPageAction({ name, strength }),
    staleTime: 1000 * 60 * 5,
    retry: false,
  })

  return (
    <div>
        <CustomJumpButton title="Search" description="Search for your favorite superheroes and villains" />
        <CustomBreadCrumbs 
          currentPage="Buscar Super Eroes" 
          breadcrumbs={[
            { label: "Inicio", to: "/" },
            { label: "Super Heroes", to: "/heroes" },
          ]}
        />
        <HeroStats />

        <SearchControls />

        <HeroGrid heroes={heroes ?? []} />
    </div>
  )
}
