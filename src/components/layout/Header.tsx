import Link from "next/link"
import { Button } from "@/components/ui/button" 
import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
} from "@/components/ui/navigation-menu"


export default function PublicHeader() {
  return (
    <div>
      <header className="norder-b bg-blue-200">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
            <NavigationMenu>
                <NavigationMenuList>
                    <NavigationMenuItem>
                        <Link href="/" legacyBehavior passHref>
                            <NavigationMenuLink className="font-bold text-xl">
                                掲示板
                            </NavigationMenuLink>
                        </Link>
                    </NavigationMenuItem>
                </NavigationMenuList>
            </NavigationMenu>
            <div className="flex item-center gap-4">
                <Button variant="outline" asChild>
                    <Link href="/login">
                    ログイン
                    </Link>
                </Button>
                <Button asChild>
                    <Link href="register">
                    登録
                    </Link>
                </Button>
            </div>

        </div>
      </header>
    </div>
  )
}
