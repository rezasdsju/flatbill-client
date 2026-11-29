
export default function UsersLoading() {
    return (
        <main className="min-h-full bg-background p-4 sm:p-6 lg:p-8">
            <div className="mx-auto max-w-7xl space-y-6">

                {/* Header */}
                <header className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                    <div className="flex items-center gap-3">
                        <div className="size-11 shrink-0 animate-pulse rounded-xl bg-muted" />

                        <div className="flex-1 space-y-2">
                            <div className="h-7 w-36 animate-pulse rounded-md bg-muted" />
                            <div className="h-4 w-56 max-w-full animate-pulse rounded-md bg-muted" />
                        </div>
                    </div>

                    <div className="h-9 w-28 animate-pulse rounded-full bg-muted" />
                </header>

                {/* Mobile Cards */}
                <section className="overflow-hidden rounded-xl border border-border bg-card shadow-sm">

                    <div className="divide-y divide-border md:hidden">
                        {Array.from({ length: 5 }).map((_, index) => (
                            <article key={index} className="space-y-4 p-4 sm:p-5">

                                {/* User Info */}
                                <div className="flex items-center gap-3">
                                    <div className="size-10 shrink-0 animate-pulse rounded-full bg-muted" />

                                    <div className="min-w-0 flex-1 space-y-2">
                                        <div className="h-4 w-32 max-w-full animate-pulse rounded bg-muted" />
                                        <div className="h-3 w-48 max-w-full animate-pulse rounded bg-muted" />
                                    </div>
                                </div>

                                {/* User Details */}
                                <div className="grid grid-cols-2 gap-3">
                                    <div className="space-y-2">
                                        <div className="h-3 w-12 animate-pulse rounded bg-muted" />
                                        <div className="h-6 w-28 max-w-full animate-pulse rounded-full bg-muted" />
                                    </div>

                                    <div className="space-y-2">
                                        <div className="h-3 w-20 animate-pulse rounded bg-muted" />
                                        <div className="h-6 w-24 max-w-full animate-pulse rounded-full bg-muted" />
                                    </div>

                                    <div className="col-span-2 flex items-center gap-2">
                                        <div className="size-4 animate-pulse rounded bg-muted" />
                                        <div className="h-4 w-28 animate-pulse rounded bg-muted" />
                                    </div>
                                </div>

                                {/* Actions */}
                                <div className="flex flex-wrap gap-2 border-t border-border pt-3">
                                    <div className="h-9 w-36 animate-pulse rounded-md bg-muted" />
                                    <div className="h-9 w-28 animate-pulse rounded-md bg-muted" />
                                </div>

                            </article>
                        ))}
                    </div>

                    {/* Desktop Table */}
                    <div className="hidden overflow-x-auto md:block">
                        <table className="w-full min-w-195 text-left text-sm">

                            <thead className="bg-muted/50">
                                <tr>
                                    {[40, 20, 20, 20, 20].map((width, index) => (
                                        <th key={index} className="px-5 py-3.5">
                                            <div
                                                className="h-3 animate-pulse rounded bg-muted"
                                                style={{ width: `${width}px` }}
                                            />
                                        </th>
                                    ))}
                                </tr>
                            </thead>

                            <tbody className="divide-y divide-border">
                                {Array.from({ length: 6 }).map((_, index) => (
                                    <tr key={index}>
                                        {/* User */}
                                        <td className="px-5 py-4">
                                            <div className="flex items-center gap-3">
                                                <div className="size-10 shrink-0 animate-pulse rounded-full bg-muted" />

                                                <div className="space-y-2">
                                                    <div className="h-4 w-32 animate-pulse rounded bg-muted" />
                                                    <div className="h-3 w-44 animate-pulse rounded bg-muted" />
                                                </div>
                                            </div>
                                        </td>

                                        {/* Role */}
                                        <td className="px-5 py-4">
                                            <div className="h-6 w-28 animate-pulse rounded-full bg-muted" />
                                        </td>

                                        {/* Email Status */}
                                        <td className="px-5 py-4">
                                            <div className="h-6 w-24 animate-pulse rounded-full bg-muted" />
                                        </td>

                                        {/* Registered Date */}
                                        <td className="px-5 py-4">
                                            <div className="h-4 w-28 animate-pulse rounded bg-muted" />
                                        </td>

                                        {/* Actions */}
                                        <td className="px-5 py-4">
                                            <div className="flex justify-end gap-2">
                                                <div className="h-9 w-36 animate-pulse rounded-md bg-muted" />
                                                <div className="h-9 w-28 animate-pulse rounded-md bg-muted" />
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>

                        </table>
                    </div>

                </section>
            </div>
        </main>
    );
}
