
"use server"
import { baseUrl } from "@/constants/baseURL"

import { protectedMutation } from "../core/server"
import { UserRole } from "@/types/userTypes"


const BASE_URL = baseUrl()

export const updateUserRole = async (userId: string, newRole: UserRole) => {
    const api = `${BASE_URL}/super-admin/users/${userId}`
    const res = await protectedMutation(api, 'PATCH', {newRole})
    const json = await res.json().catch(() => null)
    if (!res.ok) {
        throw new Error(json?.message ?? `Failed ${res.status}`)
    }
    return json
}