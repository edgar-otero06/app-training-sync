<template>
  <div class="h-screen max-h-[100dvh] flex bg-sm-greyblue1">
    <div
      class="shrink-0 hidden lg:block bg-white border-r border-slate-200"
      :class="[isSidebarExpanded ? 'basis-[271px]' : 'basis-[53px]']"
    >
      <div
        class="min-h-[56px] flex items-center px-1 bg-white border-y border-slate-200"
        :class="{ 'lg:px-2': isSidebarExpanded }"
      >
        <div
          role="button"
          tabindex="0"
          class="ml-auto p-2 rounded-lg hover:bg-slate-200/[.45] active:bg-slate-200/[.70]"
          @click="isSidebarExpanded = !isSidebarExpanded"
        >
          <SIcon :icon="IconLayoutSidebar" color="#334155" />
        </div>
      </div>
    </div>
    <div class="flex flex-col w-full bg-slate-100">
      <div class="min-h-[56px] bg-white border-y border-slate-200"></div>
      <div class="relative flex flex-col flex-1 overflow-auto p-5">
        <div v-if="APP.globalLoading" class="h-[80vh] flex justify-center items-center">
          <SLoader label="Cargando información del usuario" />
        </div>
        <div v-else class="layout-content w-full mx-auto">
          <slot></slot>
        </div>
      </div>
      <AppFloatingButton v-if="!standalone"></AppFloatingButton>
    </div>
  </div>
</template>

<script lang="ts" setup>
import { onMounted, ref, watch } from 'vue'
import { useAppStore } from 'app_alegra_commons/app'
import AppFloatingButton from 'app_alegra_commons/appFloatingButton'
import { SIcon, SLoader } from '@alegradev/smile-ui-next'
import useMicrofront from '../composables/useMicrofront'
import { convertDictionaryToObject } from '../utils/appHelpers'
import IconLayoutSidebar from '@tabler/smile-icons/IconLayoutSidebar'

const props = defineProps<{
  standalone?: boolean
}>()

const APP = useAppStore()
const { loadUserInfo } = useMicrofront()

const isSidebarExpanded = ref(getInitialSidebarState())

watch(isSidebarExpanded, expanded => {
  localStorage.setItem('s-sidebar-expanded', JSON.stringify(expanded))
})

onMounted(async () => {
  if (props.standalone) return
  await loadUserInfo(convertDictionaryToObject())
})

function getInitialSidebarState() {
  const stored = localStorage.getItem('s-sidebar-expanded')
  if (stored === null) return true
  return JSON.parse(stored)
}
</script>

<style scoped>
.layout-content:not(:has(.s-layout__content__micro--unlock-full-width)) {
  @apply lg:max-w-[1040px];
}
</style>
