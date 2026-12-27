import js from '@eslint/js';
import ts from '@typescript-eslint/eslint-plugin';
import parser from '@typescript-eslint/parser';
import vue from 'eslint-plugin-vue';
import vueParser from 'vue-eslint-parser';

export default [
  ...vue.configs['flat/essential'],
  {
    files: ['src/**/*.{ts,vue}'],
    plugins: { '@typescript-eslint': ts },
    languageOptions: { parser },
    rules: {
      ...js.configs.recommended.rules,
      ...ts.configs['eslint-recommended'].overrides[0].rules,
      ...ts.configs.recommended.rules,
      'vue/max-attributes-per-line': ['error', { singleline: 4, multiline: 1 }],
    },
  },
  {
    files: ['src/**/*.vue'],
    languageOptions: { parser: vueParser, parserOptions: { parser } },
  },
];
