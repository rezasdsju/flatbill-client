'use client'
import {
    AlertDialog,
    AlertDialogAction,
    AlertDialogCancel,
    AlertDialogContent,
    AlertDialogDescription,
    AlertDialogFooter,
    AlertDialogHeader,
    AlertDialogMedia,
    AlertDialogTitle,
} from "@/components/ui/alert-dialog"
import { updateUserRole } from "@/lib/actions/users"
import type { UserRole } from "@/types/userTypes"
import { ArrowRight, ShieldCheck } from "lucide-react"
import { useTranslations } from "next-intl"
import { useRouter } from "next/navigation"
import { useState } from "react"
import { toast } from "sonner"

type ConfirmRoleChangeProps = {
    userId: string;
    newRole: UserRole;
    currentRole: UserRole;
    open: boolean;
    openChange: (open: boolean) => void;
};

export default function ConfirmRoleChange({
    userId,
    newRole,
    currentRole,
    open,
    openChange,
}: ConfirmRoleChangeProps) {
    const router = useRouter()
    const t = useTranslations("allUsers")
    const [isConfirming, setIsConfirming] = useState(false)
    const roleLabels: Record<UserRole, string> = {
        "super-admin": t("roles.superAdmin"),
        "flat-owner": t("roles.flatOwner"),
        tenant: t("roles.tenant"),
        caretaker: t("roles.caretaker"),
        "association-admin": t("roles.associationAdmin"),
    }

    const updateRole = async () => {
        if (!userId || !newRole) {
            toast.error(t("roleChange.invalid"))
            return
        }
        setIsConfirming(true)
        try {
            const result = await updateUserRole(userId, newRole)
            if (!result?.success) {
                toast.error(
                    t("roleChange.failure"),
                    result?.message ? { description: result.message } : undefined
                )
                return
            }

            toast.success(t("roleChange.success"))
            openChange(false)
            router.refresh()
        } catch (error) {
            toast.error(
                t("roleChange.failure"),
                error instanceof Error ? { description: error.message } : undefined
            )
        } finally {
            setIsConfirming(false)
        }
    }
    return (
        <AlertDialog
            open={open}
            onOpenChange={(nextOpen) => {
                if (!isConfirming) {
                    openChange(nextOpen)
                }
            }}
        >
            <AlertDialogContent>
                <AlertDialogHeader>
                    <AlertDialogMedia className="rounded-full bg-primary/10 text-primary">
                        <ShieldCheck aria-hidden="true" />
                    </AlertDialogMedia>
                    <AlertDialogTitle>{t("roleChange.dialogTitle")}</AlertDialogTitle>
                    <AlertDialogDescription>
                        {t("roleChange.dialogDescription")}
                    </AlertDialogDescription>
                </AlertDialogHeader>
                <div className="grid grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-center gap-2 rounded-lg border border-border bg-muted/40 p-3">
                    <div className="min-w-0">
                        <p className="text-xs text-muted-foreground">{t("roleChange.currentRole")}</p>
                        <p className="mt-1 wrap-break-word text-sm font-medium text-foreground">
                            {roleLabels[currentRole]}
                        </p>
                    </div>
                    <ArrowRight className="size-4 text-muted-foreground" aria-hidden="true" />
                    <div className="min-w-0">
                        <p className="text-xs text-muted-foreground">{t("roleChange.newRole")}</p>
                        <p className="mt-1 wrap-break-word text-sm font-medium text-primary">
                            {roleLabels[newRole]}
                        </p>
                    </div>
                </div>
                <AlertDialogFooter>
                    <AlertDialogCancel disabled={isConfirming}>
                        {t("roleChange.cancel")}
                    </AlertDialogCancel>
                    <AlertDialogAction
                        disabled={isConfirming}
                        onClick={updateRole}
                    >
                        {isConfirming ? t("roleChange.confirming") : t("roleChange.confirm")}
                    </AlertDialogAction>
                </AlertDialogFooter>
            </AlertDialogContent>
        </AlertDialog>
    )
}
