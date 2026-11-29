'use client'

import { Button } from "@/components/ui/button"
import {
    Sheet,
    SheetContent,
    SheetDescription,
    SheetFooter,
    SheetHeader,
    SheetTitle,
    SheetTrigger,
} from "@/components/ui/sheet"
import { MenuIcon } from "lucide-react"
import DropdownMenu from "./DropdownMenu"
import { authClient } from "@/lib/auth-client"
import LoadingSkeleton from "./LoadingSkeleton"
import { useTranslations } from "next-intl"
import Link from "next/link"
import { useState } from "react"

export default function HamburgerSheet() {
    const t = useTranslations('nav')
    const { data: session, isPending } = authClient.useSession()
    const [open, setOpen] = useState(false)
    const user = session?.user

    return (
        <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger render={<Button variant="outline">
                <MenuIcon className="flex " />
            </Button>} />
            <SheetContent>
                <SheetHeader>
                    <SheetTitle>Menu</SheetTitle>
                    <SheetDescription>
                        Navigate through FlatBill.
                    </SheetDescription>
                </SheetHeader>

                <div className="flex flex-1 flex-col gap-6 px-4">
                    <div className="flex flex-col gap-4">
                        <Link onClick={() => setOpen(false)} href={`/`} className="pl-2">{t('home')}</Link>
                        <div className="pl-2">
                            {
                                isPending ? <LoadingSkeleton /> :
                                    user && <Link onClick={() => setOpen(false)} href={`/dashboard/${user.role}`}>{t("dashboard")}</Link>
                            }
                        </div>
                        <DropdownMenu />
                        <div onClick={() => setOpen(false)} className="pl-2">{t('about')}</div>
                        <div onClick={() => setOpen(false)} className="pl-2">{t('contact')}</div>
                    </div>
                </div>
                <SheetFooter>
                    {
                        isPending ? <LoadingSkeleton /> :
                            !user &&
                            <div className="flex flex-col gap-2">
                                <Link onClick={() => setOpen(false)} href={`/sign-in`}><button className='rounded-md px-4 py-2 border border-[#155EEF] text-[#155EEF] font-bold cursor-pointer'>Log In</button></Link>
                                <Link onClick={() => setOpen(false)} href={`/register`}><button className='rounded-md px-4 py-2 bg-[#155EEF] text-[#FFFFFF] hover:[#0047CC] font-bold cursor-pointer'>Register</button></Link>
                            </div>
                    }
                    {/* <SheetClose render={<Button variant="outline">Close</Button>} /> */}
                </SheetFooter>
            </SheetContent>
        </Sheet>
    )
}
