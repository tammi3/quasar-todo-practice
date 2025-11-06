<template>
  <q-layout view="hHh LpR fFf">
    <q-header elevated>
      <q-toolbar>
        <q-toolbar-title class="absolute-center"> To-Do App </q-toolbar-title>
      </q-toolbar>
    </q-header>

    <q-drawer class="bg-primary text-white" v-model="leftDrawerOpen" show-if-above bordered>
      <q-list>
        <q-item-label class="text-white" header> Navigation </q-item-label>

        <EssentialLink v-for="link in linksList" :key="link.title" v-bind="link" />
      </q-list>
    </q-drawer>

    <q-page-container>
      <router-view />
    </q-page-container>
    <q-footer v-if="$q.platform.is.mobile" elevated>
      <div class="max-w[600px] flex justify-center w-full">
        <q-tabs justify narrow-indicator dense class="q-mb-lg">
          <q-route-tab
            v-for="(link, index) in linksList"
            :key="index"
            class="text-white"
            :label="link.title"
            :icon="link.icon"
            :to="link.link"
            exact
          />
        </q-tabs>
      </div>
    </q-footer>
  </q-layout>
</template>

<script setup>
import { ref } from 'vue'
import { useQuasar } from 'quasar'
import EssentialLink from 'components/EssentialLink.vue'

const $q = useQuasar()

const linksList = [
  {
    title: 'To-Do',
    icon: 'list',
    link: '/',
  },
  {
    title: 'Settings',
    icon: 'settings',
    link: '/settings',
  },
]

const leftDrawerOpen = ref(false)

// function toggleLeftDrawer() {
//   leftDrawerOpen.value = !leftDrawerOpen.value
//   console.log('platform', $q.platform.is.mobile, $q.platform)
// }
</script>
