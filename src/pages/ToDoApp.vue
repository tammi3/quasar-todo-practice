<template>
  <q-page class="q-pa-md">
    <NoTasks v-if="tasksToDo.length === 0" @create-task="openManageTaskModal('add')" />
    <TasksToDo
      v-else
      :tasksToDo="tasksToDo"
      @edit-task="(data) => openManageTaskModal('edit', data)"
    />
    <CompletedTasks
      :tasksCompleted="tasksCompleted"
      @edit-task="(data) => openManageTaskModal('edit', data)"
    />

    <div class="absolute-bottom text-center q-mb-lg">
      <q-btn
        @click="openManageTaskModal('add')"
        dense
        round
        icon="add"
        size="24px"
        color="primary"
      />
    </div>
    <ManageTask
      v-model="showManageTaskModal"
      @add-task="addTask(newTask)"
      @save-task-edit="(data) => saveTaskEdit(data)"
      @close="closeManageTaskModal"
      :newTask="newTask"
      :showManageTaskModal="showManageTaskModal"
      :type="manageType"
    />
  </q-page>
</template>

<script setup>
import { ref } from 'vue'

import { useTasksStore } from 'src/stores/task'
import { storeToRefs } from 'pinia'

import ManageTask from 'src/components/ManageTask.vue'
import CompletedTasks from '../components/CompletedTasks.vue'
import TasksToDo from '../components/TasksToDo.vue'
import NoTasks from '../components/NoTasks.vue'

const store = useTasksStore()
const { tasksToDo, tasksCompleted } = storeToRefs(store)

const showManageTaskModal = ref(false)
const newTask = ref({})
const manageType = ref('')

function openManageTaskModal(type, data) {
  manageType.value = type
  newTask.value = {
    id: null,
    text: '',
    dueDate: '',
    dueTime: '',
    completed: false,
  }
  showManageTaskModal.value = true

  if (type === 'edit') {
    newTask.value = data
  }
}
function closeManageTaskModal() {
  showManageTaskModal.value = false
}
function addTask(newTask) {
  store.addTask(newTask)
  closeManageTaskModal()
}
function saveTaskEdit(data) {
  store.updateTask(data)
}
</script>
