import react from "@vitejs/plugin-react";
import fs from "fs";
import { defineConfig } from "vite";

export default defineConfig({
    plugins: [
        react({
            babel: {
                plugins: [["babel-plugin-react-compiler"]],
            },
        }),
    ],

    server: {
        port: 8080,
        https: {
            key: fs.readFileSync("certs/localhost+2-key.pem"),
            cert: fs.readFileSync("certs/localhost+2.pem"),
        },
    },
});
