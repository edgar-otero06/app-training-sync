declare module '@tabler/smile-icons/*' {
  import { Icon } from '@tabler/icons-vue'
  const component: Icon
  export default component
}

declare module '@tabler/icons-vue/dist/esm/icons/*.mjs' {
  import { Icon } from '@tabler/icons-vue'
  const component: Icon
  export default component
}
