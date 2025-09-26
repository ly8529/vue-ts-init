import { AxiosResponse } from 'axios'
import $api from './request'

export interface UserItem {
	id: number
	name: string
	email?: string
	role?: string
}

export interface PaginatedResult<T> {
	items: T[]
	total: number
}

export interface ListQuery {
	page?: number
	size?: number
	keyword?: string
}

export function listUsers(params: ListQuery = {}): Promise<AxiosResponse<PaginatedResult<UserItem>>> {
	return $api.get<PaginatedResult<UserItem>>('users', { params })
}

export function getUser(id: number): Promise<AxiosResponse<UserItem>> {
	return $api.get<UserItem>(`users/${id}`)
}

export function createUser(data: Partial<UserItem>): Promise<AxiosResponse<UserItem>> {
	return $api.post<UserItem>('users', data)
}

export function updateUser(id: number, data: Partial<UserItem>): Promise<AxiosResponse<UserItem>> {
	return $api.put<UserItem>(`users/${id}`, data)
}

export function deleteUser(id: number): Promise<AxiosResponse<boolean>> {
	return $api.delete<boolean>(`users/${id}`)
}
