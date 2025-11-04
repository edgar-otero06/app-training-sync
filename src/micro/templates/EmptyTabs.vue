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
  <STabs v-model="currentTab">
    <template #selectors>
      <STabLabel target="all"> Todos </STabLabel>
      <STabLabel target="sent"> Enviados </STabLabel>
      <STabLabel target="draft"> Borrador </STabLabel>
      <STabLabel target="cancelled"> Cancelados </STabLabel>
      <STabLabel target="withdrawn"> Retirados </STabLabel>
    </template>
    <STabContent name="all">
      <SContainer class="mt-4">
        <div class="flex justify-center items-center h-96">
          <SEmptyState
            :action="{ label: 'Label', icon: IconPlus }"
            title="Title"
            description="Description"
            is-on-component
          />
        </div>
      </SContainer>
    </STabContent>
  </STabs>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import {
  SButton,
  SPageHeading,
  STabs,
  STabLabel,
  SContainer,
  SEmptyState,
  STabContent,
} from '@alegradev/smile-ui-next'
import { IconDotsVertical, IconHelp, IconPlus } from '../components/icons'

const currentTab = ref('all')
</script>
