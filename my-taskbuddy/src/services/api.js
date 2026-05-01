import axios from 'axios'

const API = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080/api'
})

export const getTasks = (ownerId) => API.get('/tasks', { params: { ownerId } })
export const getTask = (id) => API.get(`/tasks/${id}`)
export const createTask = (task) => API.post('/tasks', task)
export const updateTask = (id, task) => API.put(`/tasks/${id}`, task)
export const deleteTask = (id) => API.delete(`/tasks/${id}`)

// Auth
export const login = (credentials) => API.post('/auth/login', credentials)
export const register = (userData) => API.post('/auth/register', userData)
export const getUserProfile = (id) => API.get(`/auth/user/${id}`)
export const updateUserProfile = (id, userData) => API.put(`/auth/user/${id}`, userData)
export const getAllUsers = () => API.get('/auth/users')
export const deleteUser = (id) => API.delete(`/auth/users/${id}`)

export default API
