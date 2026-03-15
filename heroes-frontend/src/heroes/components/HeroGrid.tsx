
import { HeroGridCard } from "./HeroGridCard"
import type { Hero } from "../types/get-heroes.response"

export const HeroGrid = ({ heroes }: { heroes: Hero[] }) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-8">
      {
        heroes.map((heroe) => {
          return (
            <HeroGridCard 
            key={heroe.id}
            heroe={heroe}
        />
          )
        })
      }
    </div>
  )
}
