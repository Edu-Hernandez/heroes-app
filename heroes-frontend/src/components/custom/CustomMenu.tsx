import { Link, useLocation } from 'react-router'
import { NavigationMenu, NavigationMenuItem, NavigationMenuLink, NavigationMenuList } from '../ui/navigation-menu'
import { cn } from '@/lib/utils';

export const CustomMenu = () => {
    const {pathname} = useLocation()

    const isActive = (path: string) => {
        return pathname === path;
    };

  return (
    <NavigationMenu className='py-5'>
        <NavigationMenuList>
            {/* HOME */}
        <NavigationMenuItem>
            <NavigationMenuLink 
            asChild 
            className={cn('rounded-md p-2', isActive('/') && 'bg-slate-200')}
            // className={navigationMenuTriggerStyle()}
            > 
                <Link to="/">Inicio</Link>
            </NavigationMenuLink>
        </NavigationMenuItem>

        {/* SEARCH */}
        <NavigationMenuItem>
            <NavigationMenuLink asChild className={cn('rounded-md p-2', isActive('/search') && 'bg-slate-200')}>
                <Link to="/search">Buscar Superheroes</Link>
            </NavigationMenuLink>
        </NavigationMenuItem>
     </NavigationMenuList>
    </NavigationMenu>
  )
}
