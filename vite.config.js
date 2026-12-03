import {defineConfig} from 'vite'
import {resolve} from "path";
import vue from '@vitejs/plugin-vue'

// https://vitejs.dev/config/
export default defineConfig({
  base: './',
  // 服务
  server: {
    // 服务器主机名
    host: '0.0.0.0',
    // 端口号
    port: 8888,
    proxy: {
      '/api': {
        target: `http://alb-izilux9y0zo0umx0ne.cn-chengdu.alb.aliyuncs.com`,
        ws: true,
        changOrigin: true,
        rewrite: path => path.replace(/^\/api/, ''),
      },
    }
  },
  plugins: [vue()],
  resolve: {
    alias: [
      {
        find: "@",
        replacement: resolve(__dirname, "src"),
      },
    ],
  },
})
