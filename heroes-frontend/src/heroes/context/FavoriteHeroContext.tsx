import { createContext, useEffect, useState, type PropsWithChildren } from 'react'
import type { Hero } from '../types/get-heroes.response';

interface FavoriteHeroContext {
    favorites: Hero[];
    favoriteCount: number;

    isFavorite: (hero: Hero) => boolean;
    toggleFavorite: (hero: Hero) => void;
}

// eslint-disable-next-line react-refresh/only-export-components
export const FavoriteHeroContext = createContext({} as FavoriteHeroContext);

export const FavoriteHeroProvider = ({children}: PropsWithChildren) => {
    
    const getFavoritesLocalStorage = (): Hero[] => {
        const favorites = localStorage.getItem('favorites');
        return favorites ? JSON.parse(favorites) : [];
    }

    const [favorites, setfavorites] = useState<Hero[]>(getFavoritesLocalStorage())


    const toggleFavorite = (hero: Hero) => {
        const existFavorite = favorites.find((fav) => fav.id === hero.id);

        if (existFavorite) {
            const isExist = favorites.filter((fav) => fav.id !== hero.id);
            setfavorites(isExist);
            return;
        }

        setfavorites([...favorites, hero])
    }

    const isFavorite = ( hero: Hero) => {
        return favorites.some((fav) => fav.id === hero.id);
    }
 
    useEffect(() => {
        localStorage.setItem('favorites', JSON.stringify(favorites))
    }, [favorites])

    return (
        <FavoriteHeroContext value={{
            favorites: favorites,
            favoriteCount: favorites.length,
            isFavorite: isFavorite,
            toggleFavorite: toggleFavorite,
        }}>
            {children}
        </FavoriteHeroContext>
    )
}
