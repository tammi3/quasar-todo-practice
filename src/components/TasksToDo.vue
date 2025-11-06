<template>
  <div>
    <q-banner class="bg-orange-7 text-white">TODO</q-banner>
    <q-list class="border-2 border-gray-300">
      <TasksView
        v-for="task in $props.tasksToDo"
        :key="task.id"
        :task="task"
        @edit-task="editTask(task)"
      />
    </q-list>
  </div>
</template>
<script setup>
import TasksView from 'src/components/TasksView.vue'
defineProps({ tasksToDo: Array })
const emit = defineEmits(['edit-task'])
function editTask(data) {
  emit('edit-task', data)
}
</script>
