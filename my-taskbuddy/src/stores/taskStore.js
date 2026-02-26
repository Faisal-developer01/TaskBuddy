import { defineStore } from 'pinia'

export const useTaskStore = defineStore('tasks', {
    state: () => {
        const saved = localStorage.getItem('taskbuddy_state')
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
            tasks: [
                {
                    id: 1,
                    title: 'Welcome to Task-Buddy!',
                    description: 'Explore the dashboard and try creating your own tasks.',
                    priority: 'MEDIUM',
                    category: 'Personal',
                    status: 'To Do',
                    dueDate: new Date().toISOString().split('T')[0],
                    isOverdue: false,
                    sharedWith: [], // Array of { userId, permission: 'view' | 'edit' }
                    ownerId: 0
                }
            ]
        }

        if (saved) {
            try {
                const parsed = JSON.parse(saved)
                return { ...initialState, ...parsed }
            } catch (e) {
                return initialState
            }
        }
        return initialState
    },
    getters: {
        visibleTasks: (state) => {
            if (!state.user) return []
            return state.tasks.filter(t =>
                t.ownerId === state.user.id ||
                t.sharedWith.some(s => s.userId === state.user.id)
            )
        },
        todayTasksCount: (state) => {
            const today = new Date().toISOString().split('T')[0]
            const visible = state.tasks.filter(t =>
                t.ownerId === state.user?.id ||
                t.sharedWith.some(s => s.userId === state.user?.id)
            )
            return visible.filter(t => t.dueDate === today).length
        },
        upcomingTasksCount: (state) => {
            const visible = state.tasks.filter(t =>
                t.ownerId === state.user?.id ||
                t.sharedWith.some(s => s.userId === state.user?.id)
            )
            return visible.filter(t => !t.isOverdue && t.status !== 'Completed').length
        },
        overdueTasksCount: (state) => {
            const visible = state.tasks.filter(t =>
                t.ownerId === state.user?.id ||
                t.sharedWith.some(s => s.userId === state.user?.id)
            )
            return visible.filter(t => t.isOverdue).length
        },
        completionPercentage: (state) => {
            const visible = state.tasks.filter(t =>
                t.ownerId === state.user?.id ||
                t.sharedWith.some(s => s.userId === state.user?.id)
            )
            if (visible.length === 0) return 0
            const completed = visible.filter(t => t.status === 'Completed').length
            return Math.round((completed / visible.length) * 100)
        }
    },
    actions: {
        save() {
            localStorage.setItem('taskbuddy_state', JSON.stringify(this.$state))
        },
        // Authentication & Role-Based Access
        register(userData) {
            const existing = this.accounts.find(a => a.email === userData.email)
            if (existing) return { success: false, message: 'Email already exists' }

            const newAccount = {
                id: Date.now(),
                avatar: userData.username.charAt(0).toUpperCase(),
                role: userData.role || 'member', // Default to member
                bio: '',
                ...userData
            }
            this.accounts.push(newAccount)
            this.save()
            return { success: true }
        },
        login(email, password) {
            const account = this.accounts.find(a => a.email === email && a.password === password)
            if (account) {
                this.user = account
                this.save()
                return { success: true }
            }
            return { success: false, message: 'Invalid email or password' }
        },
        logout() {
            this.user = null
            this.save()
        },
        // CRUD Operations
        addTask(task) {
            const newTask = {
                id: Date.now(),
                isOverdue: new Date(task.dueDate) < new Date() && task.status !== 'Completed',
                status: 'To Do',
                sharedWith: [],
                ownerId: this.user?.id || 0,
                ...task
            }
            this.tasks.push(newTask)
            this.isModalOpen = false
            this.save()
        },
        updateTask(updatedTask) {
            const index = this.tasks.findIndex(t => t.id === updatedTask.id)
            if (index !== -1) {
                this.tasks[index] = {
                    ...this.tasks[index],
                    ...updatedTask,
                    isOverdue: new Date(updatedTask.dueDate) < new Date() && updatedTask.status !== 'Completed'
                }
            }
            this.editingTask = null
            this.isModalOpen = false
            this.save()
        },
        deleteTask(taskId) {
            this.tasks = this.tasks.filter(t => t.id !== taskId)
            this.save()
        },
        updateTaskStatus(taskId, status) {
            const task = this.tasks.find(t => t.id === taskId)
            if (task) {
                task.status = status
                task.isOverdue = new Date(task.dueDate) < new Date() && status !== 'Completed'
            }
            this.save()
        },
        // Sharing Logic
        toggleShareModal(taskId = null) {
            this.activeTaskId = taskId
            this.isShareModalOpen = !this.isShareModalOpen
        },
        shareTask(userId, permission) {
            const task = this.tasks.find(t => t.id === this.activeTaskId)
            if (task) {
                // Ensure unique sharing
                const existing = task.sharedWith.find(s => s.userId === userId)
                if (existing) {
                    existing.permission = permission
                } else {
                    task.sharedWith.push({ userId, permission })
                }
            }
            this.isShareModalOpen = false
            this.save()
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
        clearCompleted() {
            this.tasks = this.tasks.filter(t => t.status !== 'Completed')
            this.save()
        }
    }
})
