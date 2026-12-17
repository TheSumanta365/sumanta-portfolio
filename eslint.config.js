import parser from "@babel/eslint-parser";
export default [
  {
    files: ["src/**/*.{ts,tsx}"],
    languageOptions: {
      parser,
      parserOptions: {
        requireConfigFile: false,
        babelOptions: {
          plugins: [["@babel/plugin-syntax-typescript", { isTSX: true }]],
        },
      },
    },
    rules: {
      "no-debugger": "error",
      "no-unreachable": "error",
      "no-duplicate-imports": "error",
      "no-constant-condition": "error",
      eqeqeq: "error",
    },
  },
];
