import antfu from '@antfu/eslint-config'

export default antfu({
  svelte: true,
  rules: {
    'style/no-tabs': 'off',
    'style/semi': ['error', 'always'],
  },
})
