<template>
  <div class="flex flex-col gap-6">
    <SPageHeading :title="$transF('profileSettings.title')" :description="$transF('profileSettings.description')" />

    <SContainer :title="$transF('profileSettings.generalInformation.title')">
      <div class="flex flex-col lg:flex-row gap-5">
        <!-- Avatar and action -->
        <div class="flex flex-col items-center gap-4 lg:w-[25%]">
          <SAvatar :image="avatarSrc" size="xxl" type="circle" />
          <SButton :label="$transF('profileSettings.generalInformation.editPhoto')" emphasis="outline" size="small" />
        </div>

        <!-- Form fields -->
        <SForm class="flex-1">
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <SInput
              id="fullName"
              v-model="form.fullName"
              :label="$transF('profileSettings.generalInformation.fullName')"
              :required="true"
              placeholder="Paula Leiva Moreno"
            />

            <SInput
              id="displayName"
              v-model="form.displayName"
              :label="$transF('profileSettings.generalInformation.displayName')"
              :label-icon="IconInfoCircle"
              placeholder="Pau Leiva"
            />

            <SPhoneNumber
              id="phone"
              v-model="form.phone"
              v-model:country="form.phoneCountry"
              :label="$transF('profileSettings.generalInformation.phone')"
              :required="true"
              placeholder="310 000 0000"
            />

            <SPhoneNumber
              id="whatsapp"
              v-model="form.whatsapp"
              v-model:country="form.whatsappCountry"
              :label="$transF('profileSettings.generalInformation.whatsapp')"
              placeholder="310 000 0000"
            />

            <div class="sm:col-span-2 w-full sm:w-1/2">
              <SDropdown
                id="country"
                v-model="form.country"
                :label="$transF('profileSettings.generalInformation.country')"
                :options="countries"
                text-key="text"
                value-key="value"
              />
            </div>
          </div>
        </SForm>
      </div>

      <template #footer>
        <div class="ml-auto flex items-center gap-2">
          <SButton :label="$transF('profileSettings.generalInformation.cancel')" size="small" emphasis="outline" />
          <SButton :label="$transF('profileSettings.generalInformation.save')" size="small" />
        </div>
      </template>
    </SContainer>

    <SContainer :title="$transF('profileSettings.language.title')">
      <div class="flex flex-col gap-1">
        <p class="text-slate-700 text-sm">{{ $transF('profileSettings.language.description') }}</p>
        <div class="w-full sm:w-[360px]">
          <SDropdown
            v-model="form.language"
            :options="languages"
            text-key="label"
            value-key="value"
          />
        </div>
      </div>
    </SContainer>

    <SContainer title="Test PokeAPI">
      <SButton 
        :label="'Fetch Pokemon'" 
        size="small" 
        emphasis="outline"
        @click="fetchPokemon"
      />
    </SContainer>
  </div>
</template>

<script setup lang="ts">
import { ref, watch } from 'vue'
import { $transF } from 'app_alegra_commons/translate'
import request from 'app_alegra_commons/request'
import { SAvatar, SButton, SContainer, SDropdown, SForm, SInput, SPageHeading, SPhoneNumber, useCountries } from '@alegradev/smile-ui-next'
import IconInfoCircle from '@tabler/smile-icons/IconInfoCircle'
import avatarSrc from '../assets/logo.png'

const { countries: availableCountries } = useCountries()

const form = ref<{
  fullName: string
  displayName: string
  phone: string
  phoneCountry: { prefix: string; keyOnEnglish: string; key: string; code: string } | null
  whatsapp: string
  whatsappCountry: { prefix: string; keyOnEnglish: string; key: string; code: string } | null
  country: string
  language: string
}>({
  fullName: 'Paula Leiva Moreno',
  displayName: 'Pau Leiva',
  phone: '310 000 0000',
  phoneCountry: null,
  whatsapp: '310 000 0000',
  whatsappCountry: null,
  country: 'Colombia',
  language: 'es-419',
})

// Inicializar el país cuando los países se carguen
watch(availableCountries, () => {
  const colombiaCountry = availableCountries.value.find(country => country.code === 'CO')
  if (colombiaCountry) {
    form.value.phoneCountry = colombiaCountry
    form.value.whatsappCountry = colombiaCountry
  }
}, { immediate: true })

const countries = ref([
  { value: 'Colombia', text: 'Colombia' },
  { value: 'México', text: 'México' },
  { value: 'España', text: 'España' },
  { value: 'Argentina', text: 'Argentina' },
  { value: 'Chile', text: 'Chile' },
])

const languages = ref([
  { value: 'es-419', label: 'Español (Latinoamérica)' },
  { value: 'en-US', label: 'English (United States)' },
])

async function fetchPokemon() {
  try {
    const response = await request({
      url: 'https://pokeapi.co/api/v2/pokemon',
      method: 'get',
      params: {
        limit: 10,
      },
    })
    console.log('Pokemon results:', response)
  } catch (error) {
    console.error('Error fetching Pokemon:', error)
  }
}
</script>



