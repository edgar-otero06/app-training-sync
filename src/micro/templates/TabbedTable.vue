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
      <STable :rows :column-config :total="7" class="mt-4">
        <template #toolbar>
          <SToolbar
            :filters="[
              {
                key: 'date',
                label: 'Date',
                icon: IconHelp,
              },
            ]"
            :toolbar-texts="{
              filter: 'Filtrar',
              by: 'Ordenar por',
              removeFilters: 'Limpiar',
              searchPlaceholder: 'Buscar',
            }"
          />
        </template>
        <template #actionsCol>
          <div class="flex justify-center items-center">
            <SButton size="small" emphasis="text" :only-icon="IconPencil" />
            <SButton size="small" emphasis="text" :only-icon="IconDotsVertical" />
          </div>
        </template>
      </STable>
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
  STable,
  SToolbar,
  STabContent,
} from '@alegradev/smile-ui-next'
import { IconDotsVertical, IconHelp, IconPencil } from '../components/icons'

const currentTab = ref('all')
const columnConfig = ref([
  { name: 'Col 1', label: 'Label' },
  { name: 'Col 2', label: 'Label' },
  { name: 'Col 3', label: 'Label' },
  { name: 'Col 4', label: 'Label' },
  { name: 'Col 5', label: 'Label' },
  { name: 'Col 6', label: 'Label' },
  { name: 'Col 7', label: 'Label' },
  { name: 'Col 8', label: 'Label' },
])
const rows = ref(
  Array(7).fill({
    'Col 1': 'Cell text',
    'Col 2': 'Cell text',
    'Col 3': 'Cell text',
    'Col 4': 'Cell text',
    'Col 5': 'Cell text',
    'Col 6': 'Cell text',
    'Col 7': 'Cell text',
    'Col 8': 'Cell text',
  }),
)
</script>
