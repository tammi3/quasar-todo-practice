<template>
  <div>
    <q-banner class="bg-green-7 text-white">COMPLETED</q-banner>
    <q-list class="border-2 border-gray-300">
      <TasksView
        v-for="task in $props.tasksCompleted"
        :key="task.id"
        :task="task"
        @edit-task="editTask(task)"
      />
    </q-list>
  </div>
</template>
<script setup>
import TasksView from './TasksView.vue'
defineProps({ tasksCompleted: Array })
const emit = defineEmits(['edit-task'])
function editTask(data) {
  emit('edit-task', data)
}
</script>
