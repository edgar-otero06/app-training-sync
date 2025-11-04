<script setup lang="ts">
import { SButton } from '@alegradev/smile-ui-next'
import IconExternalLink from '@tabler/smile-icons/IconExternalLink'

defineProps<{
  title: string
  description: string
  link: string
  selected?: boolean
}>()
</script>

<template>
  <div class="flex cursor-pointer hover:bg-slate-50">
    <div
      class="grow flex items-center px-[14px] py-3 border-l-4 border-transparent"
      :class="{ 'bg-sm-primary-50 border-sm-primary-500': selected }"
    >
      <div class="grow flex flex-col gap-1">
        <h2 class="text-slate-900 text-sm font-medium">
          {{ title }}
        </h2>
        <p class="text-slate-700 text-xs">{{ description }}</p>
      </div>
      <SButton :href="link" :only-icon="IconExternalLink" emphasis="text" tag="a" target="_blank" />
    </div>
  </div>
</template>
