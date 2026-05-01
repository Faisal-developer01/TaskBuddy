import { defineStore } from 'pinia'
import * as api from '../services/api'

export const useTaskStore = defineStore('tasks', {
    state: () => {
        const saved = localStorage.getItem('taskbuddy_auth')
        const initialState = {
            user: null, // Currently logged in user
            accounts: [
                { id: 2, username: 'Alice Smith', email: 'alice@taskbuddy.edu', avatar: 'AS', role: 'member' },
                { id: 3, username: 'Bob Johnson', email: 'bob@taskbuddy.edu', avatar: 'BJ', role: 'member' },
                { id: 4, username: 'Charlie Dave', email: 'charlie@taskbuddy.edu', avatar: 'CD', role: 'member' }
            ], // Registered user accounts
            isModalOpen: false,
            isShareModalOpen: false,
            editingTask: null,
            activeTaskId: null,
            categories: ['Work', 'Personal', 'Study', 'Urgent'],
            tasks: [],
            users: [], // List of all users for admin
            isLoading: false,
            error: null,
            isSidebarCollapsed: window.innerWidth <= 1024
        }

        if (saved) {
            try {
                const parsed = JSON.parse(saved)
                return { ...initialState, user: parsed.user }
            } catch (e) {
                return initialState
            }
        }
        return initialState
    },
    getters: {
        visibleTasks: (state) => {
            if (!state.user) return state.tasks
            return state.tasks.filter(t =>
                !t.ownerId || 
                String(t.ownerId) === String(state.user.id) ||
                (t.sharedWith && t.sharedWith.some(s => String(s.userId) === String(state.user.id)))
            )
        },
        todayTasksCount: (state) => {
            const today = new Date().toISOString().split('T')[0]
            return state.tasks.filter(t => t.dueDate === today).length
        },
        upcomingTasksCount: (state) => {
            return state.tasks.filter(t => !t.isOverdue && t.status !== 'Completed').length
        },
        overdueTasksCount: (state) => {
            return state.tasks.filter(t => t.isOverdue).length
        },
        completionPercentage: (state) => {
            if (state.tasks.length === 0) return 0
            const completed = state.tasks.filter(t => t.status === 'Completed').length
            return Math.round((completed / state.tasks.length) * 100)
        }
    },
    actions: {
        saveAuth() {
            localStorage.setItem('taskbuddy_auth', JSON.stringify({ user: this.user }))
        },
        async fetchTasks() {
            if (!this.user) return
            this.isLoading = true
            try {
                const res = await api.getTasks(this.user.id)
                this.tasks = res.data.map(t => ({
                    ...t,
                    status: t.status === 'Todo' ? 'To Do' : (t.status === 'Done' ? 'Completed' : t.status),
                    isOverdue: t.dueDate && new Date(t.dueDate) < new Date() && t.status !== 'Completed'
                }))
            } catch (err) {
                console.error("Error fetching tasks:", err)
                this.error = "Failed to fetch tasks"
            } finally {
                this.isLoading = false
            }
        },
        // Authentication & Role-Based Access
        async register(userData) {
            try {
                const res = await api.register(userData)
                return { success: true, data: res.data }
            } catch (err) {
                return { success: false, message: err.response?.data?.message || 'Registration failed' }
            }
        },
        async login(email, password) {
            try {
                const res = await api.login({ email, password })
                this.user = res.data
                this.saveAuth()
                await this.fetchTasks()
                return { success: true }
            } catch (err) {
                return { success: false, message: 'Invalid email or password' }
            }
        },
        logout() {
            this.user = null
            this.saveAuth()
        },
        // CRUD Operations
        async addTask(task) {
            try {
                const newTask = {
                    ...task,
                    ownerId: this.user?.id || 0,
                    status: 'To Do'
                }
                const res = await api.createTask(newTask)
                this.tasks.push(res.data)
                this.isModalOpen = false
            } catch (err) {
                console.error("Error adding task:", err)
                this.error = "Failed to add task"
            }
        },
        async updateTask(updatedTask) {
            try {
                const res = await api.updateTask(updatedTask.id, updatedTask)
                const index = this.tasks.findIndex(t => t.id === updatedTask.id)
                if (index !== -1) {
                    const task = {
                        ...res.data,
                        status: res.data.status === 'Todo' ? 'To Do' : (res.data.status === 'Done' ? 'Completed' : res.data.status),
                        isOverdue: res.data.dueDate && new Date(res.data.dueDate) < new Date() && res.data.status !== 'Completed'
                    }
                    this.tasks.splice(index, 1, task)
                }
                this.editingTask = null
                this.isModalOpen = false
            } catch (err) {
                console.error("Error updating task:", err)
                this.error = "Failed to update task"
            }
        },
        async deleteTask(taskId) {
            try {
                await api.deleteTask(taskId)
                this.tasks = this.tasks.filter(t => t.id !== taskId)
            } catch (err) {
                console.error("Error deleting task:", err)
                this.error = "Failed to delete task"
            }
        },
        async updateTaskStatus(taskId, status) {
            try {
                const task = this.tasks.find(t => t.id === taskId)
                if (task) {
                    const updated = { ...task, status }
                    const res = await api.updateTask(taskId, updated)
                    const index = this.tasks.findIndex(t => t.id === taskId)
                    if (index !== -1) {
                        const updatedTask = {
                            ...res.data,
                            status: res.data.status === 'Todo' ? 'To Do' : (res.data.status === 'Done' ? 'Completed' : res.data.status),
                            isOverdue: res.data.dueDate && new Date(res.data.dueDate) < new Date() && res.data.status !== 'Completed'
                        }
                        this.tasks.splice(index, 1, updatedTask)
                    }
                }
            } catch (err) {
                console.error("Error updating status:", err)
                this.error = "Failed to update status"
            }
        },
        async updateProfile(userData) {
            if (!this.user) return
            try {
                const res = await api.updateUserProfile(this.user.id, userData)
                this.user = res.data
                this.saveAuth()
                return { success: true }
            } catch (err) {
                console.error("Error updating profile:", err)
                return { success: false, message: "Failed to update profile" }
            }
        },
        // Admin User Management
        async fetchAllUsers() {
            if (this.user?.role !== 'admin') return
            this.isLoading = true
            try {
                const res = await api.getAllUsers()
                this.users = res.data
            } catch (err) {
                console.error("Error fetching users:", err)
                this.error = "Failed to fetch users"
            } finally {
                this.isLoading = false
            }
        },
        async removeUser(userId) {
            if (this.user?.role !== 'admin') return
            try {
                await api.deleteUser(userId)
                this.users = this.users.filter(u => u.id !== userId)
            } catch (err) {
                console.error("Error deleting user:", err)
                this.error = "Failed to delete user"
            }
        },
        // Sharing Logic
        toggleShareModal(taskId = null) {
            this.activeTaskId = taskId
            this.isShareModalOpen = !this.isShareModalOpen
        },
        shareTask(userId, permission) {
            // Note: Since backend model doesn't have sharedWith yet, 
            // for the guide purpose we will just mock it or skip it in persistence.
            const task = this.tasks.find(t => t.id === this.activeTaskId)
            if (task) {
                if (!task.sharedWith) task.sharedWith = []
                const existing = task.sharedWith.find(s => s.userId === userId)
                if (existing) {
                    existing.permission = permission
                } else {
                    task.sharedWith.push({ userId, permission })
                }
                // ideally call updateTask API here if backend supported it
            }
            this.isShareModalOpen = false
        },
        // UI Helpers
        setEditingTask(task) {
            this.editingTask = { ...task }
            this.isModalOpen = true
        },
        toggleModal() {
            if (this.isModalOpen) {
                this.editingTask = null
            }
            this.isModalOpen = !this.isModalOpen
        },
        async clearCompleted() {
            const completedIds = this.tasks.filter(t => t.status === 'Completed').map(t => t.id)
            for (const id of completedIds) {
                await this.deleteTask(id)
            }
        }
    }
})

