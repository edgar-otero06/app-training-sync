const noTablerDirectImport = {
  meta: {
    type: 'problem',
    docs: {
      description:
        'Disallow direct value imports from @tabler/icons-vue (type imports are allowed)',
      category: 'Best Practices',
      recommended: true,
    },
    fixable: undefined,
    schema: [],
    messages: {
      noDirectImport:
        'Direct value imports from "@tabler/icons-vue" are not allowed. Use the Smile UI icon system instead.',
    },
  },
  create(context) {
    return {
      ImportDeclaration(node) {
        if (node.source.value === '@tabler/icons-vue') {
          // Check if this is a type-only import by looking at the source code
          const sourceCode = context.getSourceCode()
          const importText = sourceCode.getText(node)

          // If the import starts with 'import type', it's a type-only import
          const isTypeOnly = importText.trim().startsWith('import type')

          // Only report if it's not a type-only import
          if (!isTypeOnly) {
            context.report({
              node,
              messageId: 'noDirectImport',
            })
          }
        }
      },
    }
  },
}

export default noTablerDirectImport
