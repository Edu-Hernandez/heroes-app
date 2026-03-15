import { use, useMemo } from "react"
  
import {
    Heart
  } from "lucide-react"
  import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {CustomJumpButton } from "@/components/custom/CustomJumButton"
import { HeroStats } from "@/heroes/components/HeroStats"
import { HeroGrid } from "@/heroes/components/HeroGrid"

import { CustomPagination } from "@/components/custom/CustomPagination"
import { CustomBreadCrumbs } from "@/components/custom/CustomBreadCrumbs"
import { useSearchParams } from "react-router"
import { useSummary } from "@/heroes/hooks/useSummary"
import { usePaginateHero } from "@/heroes/hooks/usePaginateHero"
import { FavoriteHeroContext } from "@/heroes/context/FavoriteHeroContext"

  export const HomePage = () => {

    const [searchParams, setSearchParams] = useSearchParams();
    const {favoriteCount, favorites} = use(FavoriteHeroContext)

    const activeTab = searchParams.get('tab') ?? 'all';
    const page = searchParams.get('page') ?? '1';
    const limit = searchParams.get('limit') ?? 6;
    const category = searchParams.get('category') ?? 'all';

    const selectedTab = useMemo(() => {
      const validTabs = ['all', 'favorites', 'heroes', 'villains'];
      if (!validTabs.includes(activeTab)) return 'all';
      return activeTab;
    },[activeTab])

    const onClickTab = (tab: 'all' | 'favorites' | 'heroes' | 'villains', category: string = 'all') => {
      setSearchParams((prev) => {
        prev.set('tab', tab);
        prev.set('category', category)
        prev.set('page', '1')
        return prev;
      })
    }

    const {data: heroesResponse} = usePaginateHero(+page, +limit, category)
    const {summary} =useSummary()
  
    return (
      <>

          {/* Header */}
          <CustomJumpButton title="Superhero Universe" description="Discover, explore, and manage your favorite superheroes and villains" />
          
          <CustomBreadCrumbs currentPage="Super Heroes" />

          {/* Stats Dashboard */}
          <HeroStats/>
      
          {/* Tabs */}
          <Tabs value={selectedTab} className="mb-8">
            <TabsList className="grid w-full grid-cols-4">
              <TabsTrigger 
              onClick={() => onClickTab('all', 'all')}
              value="all">All Characters ({summary?.totalHeroes})
              </TabsTrigger>
              <TabsTrigger 
              onClick={() => onClickTab('favorites')}
              value="favorites" className="flex items-center gap-2">
                <Heart className="h-4 w-4" />
                Favorites ({favoriteCount})
              </TabsTrigger>
              <TabsTrigger 
              onClick={() => onClickTab('heroes', 'hero')}
              value="heroes">Heroes ({summary?.heroCount})</TabsTrigger>
              <TabsTrigger 
              onClick={() => onClickTab('villains', 'villain')}
              value="villains">Villains ({summary?.villainCount})</TabsTrigger>
            </TabsList>

            <TabsContent value="all">
              {/* Mostrar todos los personajes */}
                <h1>Todos los personajes</h1>
                <HeroGrid heroes={heroesResponse?.heroes || []} />
            </TabsContent>
            <TabsContent value="favorites">
              {/* Mostrar todos los personajes favoritos */}
                <h1>Personajes favoritos</h1>
                <HeroGrid heroes={favorites} />
            </TabsContent>
            <TabsContent value="heroes">
              {/* Mostrar todos los personajes heroes */}
                <h1>Personajes heroes</h1>
                <HeroGrid heroes={heroesResponse?.heroes || []} />
            </TabsContent>
            <TabsContent value="villains">
              {/* Mostrar todos los personajes villains */}
                <h1>Personajes villains</h1>
                <HeroGrid heroes={heroesResponse?.heroes || []} />
            </TabsContent>
          </Tabs>
  
          {/* Pagination */}
          {
            selectedTab !== 'favorites' && (
              <CustomPagination totalPages={heroesResponse?.total || 0} />
            )
          }
        </>
    )
  }
  