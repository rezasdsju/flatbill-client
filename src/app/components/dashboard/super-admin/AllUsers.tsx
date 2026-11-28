
'use client'
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import type { IUser, UserRole } from "@/types/userTypes";
import { useLocale, useTranslations } from "next-intl";
import { CalendarDays, Check, Shield, Trash2, UsersRound, X } from "lucide-react";
import {
    Select,
    SelectContent,
    SelectGroup,
    SelectItem,
    SelectLabel,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select"
import { useState } from "react";
import { toast } from "sonner";
import { updateUserRole } from "@/lib/actions/users";
import ConfirmRoleChange from "./ConfirmRoleChange";
const formatDate = (date: string, locale: string, fallback: string) => {
    const parsedDate = new Date(date);
    if (!date || Number.isNaN(parsedDate.getTime())) {
        return fallback;
    }

    return new Intl.DateTimeFormat(locale === "bn" ? "bn-BD" : "en-BD", {
        dateStyle: "medium",
    }).format(parsedDate);
};

const userRoles: { label: string; value: UserRole }[] = [
    { label: "Super Admin", value: "super-admin" },
    { label: "Flat Owner", value: "flat-owner" },
    { label: "Tenant", value: "tenant" },
    { label: "Caretaker", value: "caretaker" },
    { label: "Association Admin", value: "association-admin" },
]

const isUserRole = (value: unknown): value is UserRole =>
    userRoles.some((role) => role.value === value);

const AllUsers = ({ users }: { users: IUser[] }) => {
    const t = useTranslations("allUsers");
    const locale = useLocale();
    const [isDialogOpen, setIsDialogOpen] = useState(false)

    const [roleChangeData, setRoleChangeData] = useState<{
        userId: string;
        newRole: UserRole;
        currentRole: UserRole;
    } | null>(null);
    const roleLabels: Record<UserRole, string> = {
        "super-admin": t("roles.superAdmin"),
        "flat-owner": t("roles.flatOwner"),
        tenant: t("roles.tenant"),
        caretaker: t("roles.caretaker"),
        "association-admin": t("roles.associationAdmin"),
    };

    const handleUserRoleUpdate = async (userId: string, newRole: UserRole, currentRole: UserRole) => {
        setRoleChangeData({ userId, newRole, currentRole });
        setIsDialogOpen(true);

    }

    return (
        <main className="min-h-full bg-background p-4 sm:p-6 lg:p-8">
            <div className="mx-auto max-w-7xl space-y-6">
                <header className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                    <div className="flex items-center gap-3">
                        <div className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                            <UsersRound className="size-5" aria-hidden="true" />
                        </div>
                        <div>
                            <h1 className="text-2xl font-semibold tracking-tight text-foreground">
                                {t("title")}
                            </h1>
                            <p className="mt-1 text-sm text-muted-foreground">
                                {t("description")}
                            </p>
                        </div>
                    </div>
                    <div className="w-fit rounded-full border border-border bg-card px-3 py-1.5 text-sm text-muted-foreground">
                        <span className="font-semibold text-card-foreground">
                            {users.length.toLocaleString(locale === "bn" ? "bn-BD" : "en-BD")}
                        </span>{" "}
                        {t("totalUsers")}
                    </div>
                </header>

                <section
                    aria-label={t("title")}
                    className="overflow-hidden rounded-xl border border-border bg-card shadow-sm"
                >
                    {users.length === 0 ? (
                        <div className="flex min-h-64 flex-col items-center justify-center px-6 py-12 text-center">
                            <div className="flex size-12 items-center justify-center rounded-full bg-muted text-muted-foreground">
                                <UsersRound className="size-6" aria-hidden="true" />
                            </div>
                            <h2 className="mt-4 font-semibold text-card-foreground">
                                {t("emptyTitle")}
                            </h2>
                            <p className="mt-1 max-w-sm text-sm text-muted-foreground">
                                {t("emptyDescription")}
                            </p>
                        </div>
                    ) : (
                        <>
                            <div className="divide-y divide-border md:hidden">
                                {users.map((user) => {
                                    const displayName = user.name?.trim() || user.email;
                                    const initials = displayName
                                        .split(/\s+/)
                                        .slice(0, 2)
                                        .map((part) => part.charAt(0))
                                        .join("")
                                        .toUpperCase();

                                    return (
                                        <article key={user._id} className="space-y-4 p-4 sm:p-5">
                                            <div className="flex min-w-0 items-center gap-3">
                                                <Avatar className="size-10">
                                                    <AvatarImage src={user.image ?? undefined} alt="" />
                                                    <AvatarFallback>{initials}</AvatarFallback>
                                                </Avatar>
                                                <div className="min-w-0 flex-1">
                                                    <p className="truncate font-medium text-card-foreground">
                                                        {displayName}
                                                    </p>
                                                    <p className="truncate text-sm text-muted-foreground">
                                                        {user.email}
                                                    </p>
                                                </div>
                                            </div>

                                            <div className="grid grid-cols-2 gap-3 text-sm">
                                                <div>
                                                    <p className="text-xs text-muted-foreground">{t("role")}</p>
                                                    <span className="mt-1 inline-flex items-center gap-1.5 rounded-full bg-muted px-2.5 py-1 text-xs font-medium text-foreground">
                                                        <Shield className="size-3.5" aria-hidden="true" />
                                                        {roleLabels[user.role]}
                                                    </span>
                                                </div>
                                                <div>
                                                    <p className="text-xs text-muted-foreground">{t("emailStatus")}</p>
                                                    <span
                                                        className={`mt-1 inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium ${user.emailVerified
                                                            ? "bg-primary/10 text-primary"
                                                            : "bg-muted text-muted-foreground"
                                                            }`}
                                                    >
                                                        {user.emailVerified ? (
                                                            <Check className="size-3.5" aria-hidden="true" />
                                                        ) : (
                                                            <X className="size-3.5" aria-hidden="true" />
                                                        )}
                                                        {user.emailVerified ? t("verified") : t("unverified")}
                                                    </span>
                                                </div>
                                                <div className="col-span-2 flex items-center gap-2 text-muted-foreground">
                                                    <CalendarDays className="size-4 shrink-0" aria-hidden="true" />
                                                    <span>{formatDate(user.createdAt, locale, t("notAvailable"))}</span>
                                                </div>
                                            </div>

                                            <div className="flex flex-wrap gap-2 border-t border-border pt-3">
                                                {/* <Button type="button" variant="outline" size="sm">
                                                    <Shield aria-hidden="true" />
                                                    {t("changeRole")}
                                                </Button> */}
                                                <Select
                                                    defaultValue={user.role}
                                                    onValueChange={(value) => {
                                                        if (isUserRole(value) && value !== user.role) {
                                                            handleUserRoleUpdate(user._id, value, user.role);
                                                        }
                                                    }}>
                                                    <SelectTrigger className="w-full max-w-48">
                                                        <SelectValue />
                                                    </SelectTrigger>
                                                    <SelectContent>
                                                        <SelectGroup>
                                                            {/* <SelectLabel>Fruits</SelectLabel> */}
                                                            {userRoles.map((role) => (
                                                                <SelectItem key={role.value} value={role.value}>
                                                                    {role.label}
                                                                </SelectItem>
                                                            ))}
                                                        </SelectGroup>
                                                    </SelectContent>
                                                </Select>
                                                <Button type="button" variant="destructive" size="sm">
                                                    <Trash2 aria-hidden="true" />
                                                    {t("deleteUser")}
                                                </Button>
                                            </div>
                                        </article>
                                    );
                                })}
                            </div>

                            <div className="hidden overflow-x-auto md:block">
                                <table className="w-full min-w-195 text-left text-sm">
                                    <thead className="bg-muted/50 text-xs uppercase tracking-wide text-muted-foreground">
                                        <tr>
                                            <th scope="col" className="px-5 py-3.5 font-medium">{t("user")}</th>
                                            <th scope="col" className="px-5 py-3.5 font-medium">{t("role")}</th>
                                            <th scope="col" className="px-5 py-3.5 font-medium">{t("emailStatus")}</th>
                                            <th scope="col" className="px-5 py-3.5 font-medium">{t("registered")}</th>
                                            <th scope="col" className="px-5 py-3.5 text-right font-medium">{t("actions")}</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-border">
                                        {users.map((user) => {
                                            const displayName = user.name?.trim() || user.email;
                                            const initials = displayName
                                                .split(/\s+/)
                                                .slice(0, 2)
                                                .map((part) => part.charAt(0))
                                                .join("")
                                                .toUpperCase();

                                            return (
                                                <tr key={user._id} className="transition-colors hover:bg-muted/30">
                                                    <td className="px-5 py-4">
                                                        <div className="flex min-w-0 items-center gap-3">
                                                            <Avatar>
                                                                <AvatarImage src={user.image ?? undefined} alt="" />
                                                                <AvatarFallback>{initials}</AvatarFallback>
                                                            </Avatar>
                                                            <div className="min-w-0">
                                                                <p className="truncate font-medium text-card-foreground">
                                                                    {displayName}
                                                                </p>
                                                                <p className="truncate text-muted-foreground">{user.email}</p>
                                                            </div>
                                                        </div>
                                                    </td>
                                                    <td className="px-5 py-4">
                                                        <span className="inline-flex items-center gap-1.5 rounded-full bg-muted px-2.5 py-1 text-xs font-medium text-foreground">
                                                            <Shield className="size-3.5" aria-hidden="true" />
                                                            {roleLabels[user.role]}
                                                        </span>
                                                    </td>
                                                    <td className="px-5 py-4">
                                                        <span
                                                            className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium ${user.emailVerified
                                                                ? "bg-primary/10 text-primary"
                                                                : "bg-muted text-muted-foreground"
                                                                }`}
                                                        >
                                                            {user.emailVerified ? (
                                                                <Check className="size-3.5" aria-hidden="true" />
                                                            ) : (
                                                                <X className="size-3.5" aria-hidden="true" />
                                                            )}
                                                            {user.emailVerified ? t("verified") : t("unverified")}
                                                        </span>
                                                    </td>
                                                    <td className="px-5 py-4 text-muted-foreground">
                                                        {formatDate(user.createdAt, locale, t("notAvailable"))}
                                                    </td>
                                                    <td className="px-5 py-4">
                                                        <div className="flex justify-end gap-2">
                                                            {/* <Button type="button" variant="outline" size="sm">
                                                                <Shield aria-hidden="true" />
                                                                {t("changeRole")}
                                                            </Button> */}
                                                            <Select
                                                                defaultValue={user.role}
                                                                onValueChange={(value) => {
                                                                    if (isUserRole(value) && value !== user.role) {
                                                                        handleUserRoleUpdate(user._id, value, user.role);
                                                                    }
                                                                }}>
                                                                <SelectTrigger className="w-full max-w-48">
                                                                    <SelectValue />
                                                                </SelectTrigger>
                                                                <SelectContent>
                                                                    <SelectGroup>
                                                                        {/* <SelectLabel>Fruits</SelectLabel> */}
                                                                        {userRoles.map((role) => (
                                                                            <SelectItem key={role.value} value={role.value}>
                                                                                {role.label}
                                                                            </SelectItem>
                                                                        ))}
                                                                    </SelectGroup>
                                                                </SelectContent>
                                                            </Select>
                                                            <Button type="button" variant="destructive" size="sm">
                                                                <Trash2 aria-hidden="true" />
                                                                {t("deleteUser")}
                                                            </Button>
                                                        </div>
                                                    </td>
                                                </tr>
                                            );
                                        })}
                                    </tbody>
                                </table>
                            </div>
                        </>
                    )}
                </section>
            </div>


            {
                roleChangeData && (
                    <ConfirmRoleChange
                        userId={roleChangeData.userId}
                        newRole={roleChangeData.newRole}
                        currentRole={roleChangeData.currentRole}
                        open={isDialogOpen}
                        openChange={setIsDialogOpen}
                    />
                )
            }
        </main>
    );
};

export default AllUsers;
