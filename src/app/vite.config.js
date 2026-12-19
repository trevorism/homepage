import {defineConfig} from 'vite'
import vue from '@vitejs/plugin-vue'
import tailwindcss from "@tailwindcss/vite";
import Markdown from 'unplugin-vue-markdown/vite'
import shiki from '@shikijs/markdown-it'
import anchor from 'markdown-it-anchor'

export default defineConfig({
    plugins: [
        tailwindcss(),
        Markdown({
            async markdownItSetup(md) {
                md.use(anchor, { permalink: anchor.permalink.headerLink() })
                md.use(await shiki({ theme: 'github-light' }))
            }
        }),
        vue({ include: [/\.vue$/, /\.md$/] })
    ],
    ssr: {
        noExternal: ['vue3-click-away']
    },
    server: {
        host: "localhost",
        proxy: {
            '/api': {
                target: 'http://127.0.0.1:8080/',
                changeOrigin: false,
                xfwd: true,
                secure: false,
                configure: (proxy, _options) => {
                    proxy.on('error', (err, _req, _res) => {
                        console.log('proxy error', err);
                    });
                    proxy.on('proxyReq', (proxyReq, req, _res) => {
                        console.log('Sending Request to the Target:', req.method, req.url);
                    });
                    proxy.on('proxyRes', (proxyRes, req, _res) => {
                        console.log('Received Response from the Target:', proxyRes.statusCode, req.url);
                    });
                }
            },
            '/_ah': {
                target: 'http://127.0.0.1:8080/',
                changeOrigin: true,
                secure: false
            }
        }
    }
})
