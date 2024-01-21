module.exports = {
  env: {
    browser: true,
    es2021: true
  },
  extends: [
    'eslint:recommended',
    'plugin:@typescript-eslint/recommended',
    'plugin:vue/vue3-essential'
  ],
  overrides: [
    {
      env: {
        node: true
      },
      files: ['.eslintrc.{js,cjs}'],
      parserOptions: {
        sourceType: 'script'
      }
    }
  ],
  parserOptions: {
    ecmaVersion: 'latest',
    parser: '@typescript-eslint/parser',
    sourceType: 'module'
  },
  plugins: ['@typescript-eslint', 'vue'],
  rules: {
    'no-var': 'error', // 要求使用 let 或 const 而不是 var
    'no-console': process.env.NODE_ENV === 'production' ? 'warn' : 'off',
    'no-debugger': process.env.NODE_ENV === 'production' ? 'warn' : 'off',
    // 关闭函数前加空格，0为关 1为开
    'space-before-function-paren': 0,
    // 关闭不能在子组件中修改prop报错
    'vue/no-mutating-props': 0,
    'no-unexpected-multiline': 'error', //禁止多余空行
    // TS
    '@typescript-eslint/no-unused-vars': 'errror', // 禁止定义未使用的变量
    '@typescript-eslint/prefer-ts-expect-error': 'error', // 禁止使用

    // vue
    'vue/multi-word-component-names': 'off', // 要求组件名称始终为 - 链接的单词
    'vue/no-mutating-props': 'off', // 不允许组件prop的变化
    'vue/attribute-hyphenation': 'off' // 对模板中的自定义组件强制实施属性命名样式
  }
};
