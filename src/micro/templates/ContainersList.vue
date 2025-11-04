<template>
  <SPageHeading title="Title" description="Description">
    <template #actions>
      <div class="flex items-center gap-2">
        <SButton label="Ayuda" size="small" emphasis="text" :icon-left="IconHelp" />
        <SButton emphasis="outline" :only-icon="IconDotsVertical" />
        <SButton label="Label" emphasis="outline" />
        <SButton label="Label" />
      </div>
    </template>
  </SPageHeading>
  <div class="flex flex-col gap-6">
    <SContainer>
      <div class="h-80"></div>
    </SContainer>
    <SContainer title="Section header">
      <div class="h-80"></div>
      <template #footer>
        <SButton label="Label" size="small" emphasis="text" />
        <SButton class="ml-auto" label="Label" size="small" emphasis="outline" />
        <SButton label="Label" size="small" />
      </template>
    </SContainer>
  </div>
</template>

<script setup lang="ts">
import { SButton, SPageHeading, SContainer } from '@alegradev/smile-ui-next'
import { IconDotsVertical, IconHelp } from '../components/icons'
</script>
