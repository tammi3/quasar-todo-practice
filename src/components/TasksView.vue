<template>
  <q-item
    v-if="$props.task"
    :class="$props.task.completed ? 'bg-green-2' : 'bg-orange-2'"
    tag="label"
    v-ripple
    clickable
  >
    <q-item-section @click="toggleTaskCompletion" avatar top>
      <q-checkbox
        v-model="$props.task.completed"
        val="cyan"
        color="cyan"
        @update:model-value="emitUpdate"
      />
    </q-item-section>

    <q-item-section>
      <q-item-label :class="$props.task.completed ? 'text-strike' : ''">
        {{ $props.task.text }}
      </q-item-label>
    </q-item-section>

    <q-item-section side>
      <div class="row">
        <div class="justify column-center">
          <q-icon name="event" class="q-mr-sm" />
        </div>
        <div class="column">
          <q-item-label class="justify-end" caption>{{ $props.task.dueDate }}</q-item-label>
          <q-item-label class="justify-end" caption>{{ $props.task.dueTime }}</q-item-label>
        </div>
      </div>
    </q-item-section>
    <q-item-section side>
      <div class="flex">
        <q-btn @click="getEditId($props.task.id)" flat round dense color="primary" icon="edit" />
        <q-btn
          @click="promptDeleteTask($props.task.id)"
          flat
          round
          dense
          color="red"
          icon="delete"
        />
      </div>
    </q-item-section>
  </q-item>
</template>

<script setup>
import { useTasksStore } from 'src/stores/task'
import { useQuasar } from 'quasar'

const store = useTasksStore()

const $q = useQuasar()

const emit = defineEmits(['edit-task'])
const props = defineProps({
  task: Object,
  editTaskId: Number,
})

function toggleTaskCompletion() {
  ;[props.task.value.completed] = !props.task.value.completed
  emitUpdate()
}
function emitUpdate() {
  store.updateTask({ ...props.task.value })
}
function promptDeleteTask(id) {
  $q.dialog({
    title: 'Confirm',
    message: 'Would you like to delete this task?',
    ok: {
      push: true,
    },
    cancel: {
      push: true,
      color: 'negative',
    },
    persistent: true,
  }).onOk(() => {
    deleteTask(id)
  })
}
function deleteTask(id) {
  store.deleteTask(id)
}
function getEditId() {
  emit('edit-task', { ...props.task })
}
</script>
