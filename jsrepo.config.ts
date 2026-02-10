import { defineConfig } from 'jsrepo';

export default defineConfig({
    registries: ["github/DavidHDev/react-bits"],
    paths: {
        "*": "./src/components/reactbits"
    },
});
