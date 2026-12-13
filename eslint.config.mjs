import eslint from "@eslint/js";
import angular from "angular-eslint";
import eslintPluginPrettier from "eslint-plugin-prettier";
import tseslint from "typescript-eslint";

export default tseslint.config(
    {
        ignores: ["dist/**", "out-tsc/**", ".angular/**", "node_modules/**"],
    },
    {
        files: ["**/*.ts"],
        extends: [eslint.configs.recommended, ...tseslint.configs.recommended, ...tseslint.configs.stylistic, ...angular.configs.tsRecommended],
        processor: angular.processInlineTemplates,
        plugins: {
            prettier: eslintPluginPrettier,
        },
        rules: {
            "@angular-eslint/directive-selector": ["error", { type: "attribute", prefix: ["app", "ai"], style: "camelCase" }],
            "@angular-eslint/component-selector": ["error", { type: "element", prefix: ["app", "ai"], style: "kebab-case" }],
            "@typescript-eslint/consistent-type-definitions": "off",
            "prettier/prettier": "error",
        },
    },
    {
        files: ["**/*.html"],
        extends: [...angular.configs.templateRecommended, ...angular.configs.templateAccessibility],
        rules: {},
    },
);
