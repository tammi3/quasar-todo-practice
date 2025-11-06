<template>
  <form @submit.prevent="handleSumbit">
    <q-dialog v-model="$props.showManageTaskModal" persistent>
      <q-card>
        <q-card-section>
          <div class="text-h6">{{ $props.type === 'add' ? 'Add New' : 'Edit' }} Task</div>
          <div class="mt-2 text-red-600" v-if="errorMessage">{{ errorMessage }}</div>
        </q-card-section>

        <q-card-section>
          <q-input
            v-model="$props.newTask.text"
            label="Task Description"
            type="text"
            :rules="[(val) => !!val || 'Task description is required']"
          />
          <q-input
            filled
            v-model="dueDateTime"
            readonly
            :rules="[(val) => !!val || 'Due date and time is required']"
          >
            <template v-slot:prepend>
              <q-icon name="event" class="cursor-pointer">
                <q-popup-proxy cover transition-show="scale" transition-hide="scale">
                  <q-date v-model="dueDateTime" mask="YYYY-MM-DD HH:mm">
                    <div class="row items-center justify-end">
                      <q-btn v-close-popup label="Close" color="primary" flat />
                    </div>
                  </q-date>
                </q-popup-proxy>
              </q-icon>
            </template>

            <template v-slot:append>
              <q-icon name="access_time" class="cursor-pointer">
                <q-popup-proxy cover transition-show="scale" transition-hide="scale">
                  <q-time v-model="dueDateTime" mask="YYYY-MM-DD HH:mm" format24h>
                    <div class="row items-center justify-end">
                      <q-btn v-close-popup label="Close" color="primary" flat />
                    </div>
                  </q-time>
                </q-popup-proxy>
              </q-icon>
            </template>
          </q-input>
        </q-card-section>

        <q-card-actions right>
          <q-btn flat label="Cancel" color="primary" v-close-popup @click="closeModal" />
          <q-btn
            v-if="$props.type === 'add'"
            flat
            label="Add"
            color="primary"
            @click="handleSumbit"
          />
          <q-btn v-else flat label="Save" color="primary" @click="handleSumbit" />
        </q-card-actions>
      </q-card>
    </q-dialog>
  </form>
</template>
<script setup>
import { ref, onMounted, watch } from 'vue'

const dueDateTime = ref('')
const errorMessage = ref('')
const emit = defineEmits(['add-task', 'close', 'save-task-edit'])
const props = defineProps({
  newTask: Object,
  showManageTaskModal: Boolean,
  type: String,
})
watch(
  () => props.showManageTaskModal,
  (newVal) => {
    newVal && props.type === 'edit'
      ? (dueDateTime.value = `${props.newTask.dueDate} ${props.newTask.dueTime}`)
      : null
  },
)

function handleSumbit() {
  if (!props.newTask.text || !dueDateTime.value) {
    errorMessage.value = 'Please fill in all required fields.'
    setTimeout(() => {
      errorMessage.value = ''
    }, 3000)
    return
  }
  ;[props.newTask.dueDate, props.newTask.dueTime] = dueDateTime.value.split(' ')
  dueDateTime.value = ''
  if (props.type === 'add') {
    emit('add-task')
  } else {
    emit('save-task-edit', { ...props.newTask })
    emit('close')
  }
}
function closeModal() {
  dueDateTime.value = ''
  emit('close')
}
onMounted(() => {})
</script>
