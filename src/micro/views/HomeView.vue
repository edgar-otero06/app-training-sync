<template>
  <div class="flex flex-col gap-12 py-3">
    <div class="flex items-center justify-between">
      <h1 class="text-slate-900 text-4xl font-semibold">
        ¡Bienvenid@ a <span class="text-sm-primary-600">Smile</span>!
      </h1>
      <SButton
        :icon-left="IconUser"
        label="Ajustes de perfil"
        emphasis="outline"
        @click="goToProfileSettings"
      />
    </div>
    <section class="flex flex-col gap-4">
      <div class="flex flex-col gap-1">
        <h2 class="text-slate-900 text-xl font-semibold">Recursos útiles</h2>
        <p class="text-slate-700 text-sm">Todo lo que necesitas para empezar.</p>
      </div>
      <div class="flex flex-wrap gap-2">
        <SButton
          v-for="resource in RESOURCES"
          :key="resource.title"
          :label="resource.title"
          :href="resource.url"
          emphasis="outline"
          tag="a"
          target="_blank"
        />
      </div>
    </section>
    <section class="flex flex-col sm:flex-row justify-between gap-4">
      <div class="flex flex-col items-start gap-4">
        <div class="flex flex-col gap-1">
          <h2 class="text-slate-900 text-xl font-semibold">Layouts pre-fabricados</h2>
          <p class="text-slate-700 text-sm">
            Con estos templates listos para usar, comenzarás tu proyecto más rápido.
          </p>
        </div>
        <SButton
          :icon-left="IconLayoutGrid"
          label="Ver layouts"
          emphasis="outline"
          @click="showLayouts = true"
        />
      </div>
      <div class="flex justify-center items-center">
        <div class="w-[185px] h-[120px] rounded-xl shadow-md overflow-hidden">
          <DefaultLayout class="w-[1280px] min-h-[832px] scale-[0.145] origin-top-left" standalone>
            <StatsTable />
          </DefaultLayout>
        </div>
        <div class="w-[225px] h-[146px] rounded-xl shadow-md overflow-hidden -mx-24 z-10">
          <DefaultLayout class="w-[1280px] min-h-[832px] scale-[0.176] origin-top-left" standalone>
            <SimpleTable />
          </DefaultLayout>
        </div>
        <div class="w-[185px] h-[120px] rounded-xl shadow-md overflow-hidden">
          <DefaultLayout class="w-[1280px] min-h-[832px] scale-[0.145] origin-top-left" standalone>
            <EmptyTabs />
          </DefaultLayout>
        </div>
      </div>
    </section>
    <section class="flex flex-col gap-4">
      <div class="flex flex-col gap-1">
        <h2 class="text-slate-900 text-xl font-semibold">Built-in features</h2>
        <p class="text-slate-700 text-sm">Funcionalidades listas e integradas en este template.</p>
      </div>
      <div class="flex flex-col sm:flex-row gap-4">
        <SContainer class="flex-1">
          <div class="flex items-center gap-4">
            <div class="bg-slate-200/[45%] rounded-lg p-2">
              <SIcon :icon="IconLanguage" size="24" />
            </div>
            <div>
              <h3 class="text-slate-700 text-base leading-7 font-semibold">
                {{ $transF('translationsSupport.title') }}
              </h3>
              <p class="text-slate-500 text-sm">
                {{ $transF('translationsSupport.description') }}
                <a
                  href="https://smile-ui-next.alegra.com/story/src-stories-longfile6-story-js#traduccion"
                  target="_blank"
                  class="text-sm-primary-600 underline"
                >
                  Saber más
                </a>
              </p>
            </div>
          </div>
        </SContainer>
        <SContainer class="flex-1">
          <div class="flex items-center gap-4">
            <div class="bg-slate-200/[45%] rounded-lg p-2">
              <SIcon :icon="IconMoodHappy" size="24" />
            </div>
            <div>
              <h3 class="text-slate-700 text-base leading-7 font-semibold">
                Soporte para Tabler Icons
              </h3>
              <p class="text-slate-500 text-sm">
                Usamos los íconos de Tabler usando
                <STag label="SIcon" type="slate" />.
                <a
                  href="https://smile-ui-next.alegra.com/story/src-stories-use-tabler-story-js#ejemplos-de-uso"
                  target="_blank"
                  class="text-sm-primary-600 underline"
                >
                  Saber más
                </a>
              </p>
            </div>
          </div>
        </SContainer>
      </div>
    </section>
  </div>
  <SModal
    v-model="showLayouts"
    :footer="false"
    title="Lista de layouts pre-fabricados"
    size="xlarge"
    show-close-icon
    no-padding
  >
    <div class="flex">
      <div class="w-[310px] border-r border-slate-200 divide-y divide-slate-200">
        <ListItem
          v-for="template in TEMPLATES"
          :key="template.title"
          :selected="selectedTemplate.title === template.title"
          :title="template.title"
          :description="template.description"
          :link="template.githubUrl"
          @click="selectedTemplate = template"
        />
      </div>
      <div class="grow bg-slate-100 h-[452px] flex items-center justify-center rounded-br-2xl">
        <div class="w-[571px] h-[371px] rounded-xl shadow-md overflow-hidden">
          <DefaultLayout class="w-[1280px] h-[832px] scale-[0.446] origin-top-left" standalone>
            <component :is="selectedTemplate.component" />
          </DefaultLayout>
        </div>
      </div>
    </div>
  </SModal>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { $transF } from 'app_alegra_commons/translate'
import { SButton, SContainer, SIcon, SModal, STag } from '@alegradev/smile-ui-next'
import ListItem from '../components/ListItem.vue'
import DefaultLayout from '../layouts/DefaultLayout.vue'
import SimpleTable from '../templates/SimpleTable.vue'
import TabbedTable from '../templates/TabbedTable.vue'
import StatsTable from '../templates/StatsTable.vue'
import ContainersList from '../templates/ContainersList.vue'
import EmptyTabs from '../templates/EmptyTabs.vue'
import IconLanguage from '@tabler/smile-icons/IconLanguage'
import IconLayoutGrid from '@tabler/smile-icons/IconLayoutGrid'
import IconMoodHappy from '@tabler/smile-icons/IconMoodHappy'
import IconUser from '@tabler/smile-icons/IconUser'

const router = useRouter()

function goToProfileSettings() {
  router.push('/ajustes-perfil')
}

const GITHUB_URL = 'https://github.com/alegradev/app-alegra-template/blob/main/src/micro/templates'

const RESOURCES = [
  {
    title: '📘 Documentación de SmileUI',
    url: 'https://smile-ui-next.alegra.com',
  },
  {
    title: '🐙 Repositorio de SmileUI',
    url: 'https://github.com/alegradev/smile-ui-next',
  },
  {
    title: '🤖 Instalación y uso del MCP Server de SmileUI',
    url: 'https://smile-ui-next.alegra.com/story/src-stories-mcp-documentation-story-js',
  },
  {
    title: '🤝 Cómo Contribuir a SmileUI',
    url: 'https://smile-ui-next.alegra.com/story/src-stories-contribution-story-js',
  },
  {
    title: '🧩 Módulos Federados: Cómo exportar components y stores',
    url: 'https://www.notion.so/alegraweb/Exportaci-n-de-componentes-stores-composables-funciones-como-m-dulos-federados-8310f374e4d641f2ad89c3d9ea770b7a',
  },
  {
    title: '✅ Reglas del microfront en el orquestador',
    url: 'https://smile-ui-next.alegra.com/story/src-stories-longfile1-story-js#microfrontend-en-el-orquestador',
  },
  {
    title: '🖼️ Uso eficiente de Tabler Icons',
    url: 'https://smile-ui-next.alegra.com/story/src-stories-use-tabler-story-js',
  },
  {
    title: '🛠️ Alegra Commons: Utilidades (Traducciones, requests con Axios, eventos GTM)',
    url: 'https://smile-ui-next.alegra.com/story/src-stories-longfile6-story-js',
  },
  {
    title: '⚙️ Alegra Commons: Store Global (Módulos APP/SESSION)',
    url: 'https://smile-ui-next.alegra.com/story/src-stories-longfile4-story-js',
  },
  {
    title: '🔄 Procedimiento para actualizar tu microfront',
    url: 'https://smile-ui-next.alegra.com/story/src-stories-longfile5-story-js',
  },
  {
    title: '⚡ Checklist de performance para tu microfront',
    url: 'https://www.notion.so/alegraweb/Checklist-de-buenas-pr-cticas-para-microfrontends-23155f936765805aa2fffd7ab83b8084',
  },
  {
    title: '🚀 Guía de despliegue a producción',
    url: 'https://www.notion.so/alegraweb/Pasos-para-despliegue-de-nuevo-microfront-Vue-2-Vue-3-0d4705d659b142669350f44b130e7bdf',
  },
]

const TEMPLATES = [
  {
    title: 'Simple table',
    description: 'Page heading · Toolbar · Table',
    component: SimpleTable,
    githubUrl: `${GITHUB_URL}/SimpleTable.vue`,
  },
  {
    title: 'Tabbed table',
    description: 'Page heading · Tabs · Toolbar · Table',
    component: TabbedTable,
    githubUrl: `${GITHUB_URL}/TabbedTable.vue`,
  },
  {
    title: 'Stats table',
    description: 'Page heading · Stats · Toolbar · Table',
    component: StatsTable,
    githubUrl: `${GITHUB_URL}/StatsTable.vue`,
  },
  {
    title: 'Containers',
    description: 'Page heading · Container',
    component: ContainersList,
    githubUrl: `${GITHUB_URL}/ContainersList.vue`,
  },
  {
    title: 'Empty tabs',
    description: 'Page heading · Tabs · Container · Empty state',
    component: EmptyTabs,
    githubUrl: `${GITHUB_URL}/EmptyTabs.vue`,
  },
]

const showLayouts = ref(false)
const selectedTemplate = ref(TEMPLATES[0])
</script>
