"use client"

import { useEffect, useState } from "react"
import { useMediaQuery } from "react-responsive"
import { useIsClient } from "usehooks-ts"
import { Menu } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Sheet, SheetContent, SheetTrigger, SheetTitle } from "@/components/ui/sheet"

export interface NavLink {
  label: string
  href: string
}

interface MobileMenuProps {
  links: readonly NavLink[]
}

export function MobileMenu({ links }: MobileMenuProps) {
  const [open, setOpen] = useState(false)
  const isClient = useIsClient()
  const isDesktop = useMediaQuery({ minWidth: 768 })

  useEffect(() => {
    if (isClient && isDesktop) {
      setOpen(false)
    }
  }, [isClient, isDesktop])

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild>
        <Button
          variant="ghost"
          size="icon"
          className="md:hidden"
          aria-label="메뉴 열기"
        >
          <Menu className="size-5" />
        </Button>
      </SheetTrigger>
      <SheetContent side="left" className="w-72">
        <SheetTitle className="sr-only">네비게이션 메뉴</SheetTitle>
        <nav className="flex flex-col gap-2 pt-6">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="rounded-md px-3 py-2 text-sm font-medium hover:bg-muted transition-colors"
            >
              {link.label}
            </a>
          ))}
        </nav>
      </SheetContent>
    </Sheet>
  )
}
