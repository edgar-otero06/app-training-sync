import type { Compiler as RspackCompiler } from '@rspack/core'

const path = require('path')

/**
 * This plugin intercepts remote entry requests (via the `beforeRequest` hook).
 * It looks for the icon name in the request and replaces it with the correct path.
 * It also adds the `@tabler/icons-vue/dist/esm/icons/` prefix to the request.
 */

class TablerIconsResolverPlugin {
  options: {
    prefix: string
  }

  constructor(options = {}) {
    this.options = {
      prefix: '@tabler/icons-vue/dist/esm/icons/',
      ...options,
    }
  }

  apply(compiler: RspackCompiler) {
    compiler.hooks.normalModuleFactory.tap('TablerIconsResolverPlugin', factory => {
      factory.hooks.resolve.tap('TablerIconsResolverPlugin', result => {
        if (!result) return result

        const request = result.request

        // Check if the request is for a Tabler icon
        if (request.startsWith('@tabler/smile-icons/')) {
          // Extract the icon name from the request
          const iconName = request.split('/').pop()?.replace('.mjs', '')
          // Create the new path
          const newPath = path.join(this.options.prefix, `${iconName ?? 'IconHelp'}.mjs`)

          // Update the request
          result.request = newPath
        }

        return result
      })
    })
  }
}

export default TablerIconsResolverPlugin
