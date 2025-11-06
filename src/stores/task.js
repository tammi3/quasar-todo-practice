import { defineStore, acceptHMRUpdate } from 'pinia'

export const useTasksStore = defineStore('tasks', {
  state: () => ({
    taskToSave: {},
    taskToEdit: {},
    tasks: [
      { id: 1, text: 'Buy groceries', dueDate: '2024-06-10', dueTime: '17:00', completed: false },
      { id: 2, text: 'Walk the dog', dueDate: '2024-06-11', dueTime: '08:00', completed: true },
      { id: 3, text: 'Read a book', dueDate: '2024-06-12', dueTime: '20:00', completed: false },
    ],
  }),

  getters: {
    tasksToDo: (state) => state.tasks.filter((task) => !task.completed),
    tasksCompleted: (state) => state.tasks.filter((task) => task.completed),
  },

  actions: {
    updateTask(updatedTask) {
      const index = this.tasks.findIndex((task) => task.id === updatedTask.id)
      if (index !== -1) {
        this.tasks.splice(index, 1, updatedTask)
      }
    },
    deleteTask(taskId) {
      this.tasks = this.tasks.filter((task) => task.id !== taskId)
    },
    addTask(newTask) {
      const highestId = Math.max(...this.tasks.map((task) => task.id))
      const newTaskId = highestId + 1
      newTask.id = newTaskId
      this.tasks.push(newTask)
    },
  },
})

if (import.meta.hot) {
  import.meta.hot.accept(acceptHMRUpdate(useTasksStore, import.meta.hot))
}
