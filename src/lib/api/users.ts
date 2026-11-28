'use server'
import { baseUrl } from "@/constants/baseURL"
import { authFetch } from "../core/server"

const BASE_URL = baseUrl()

export const getTenantsByFlatOwner = async () => {
    const api = `${BASE_URL}/flat-owner/select-tenant`
    const res = await authFetch(api)
    return res.json()
}

export const getAssignedTenantsByFlatOwner = async () => {
    const api = `${BASE_URL}/flat-owner/my-tenants`
    const res = await authFetch(api)
    return res.json()
}



export const getAllUsersByAdmin = async () => {
    const api = `${BASE_URL}/super-admin/users`
    const res = await authFetch(api)
    return res.json()
}