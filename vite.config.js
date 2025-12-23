import { fileURLToPath, URL } from 'node:url'
import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import vueDevTools from 'vite-plugin-vue-devtools'
import AutoImport from 'unplugin-auto-import/vite'
import Components from 'unplugin-vue-components/vite'
import { ElementPlusResolver } from 'unplugin-vue-components/resolvers'

export default defineConfig({
  plugins: [
    vue(),
    vueDevTools(),
    // 修复问题1：AutoImport 配置和 Components 保持一致，加 importStyle: 'scss'
    AutoImport({
      dts: true, // 修复问题3：生成声明文件，避免解析错乱
      resolvers: [ElementPlusResolver({ importStyle: true })], // 统一配置 importStyle
    }),
    Components({
      dts: true, // 修复问题3：生成组件声明文件
      resolvers: [ElementPlusResolver({ importStyle: true })], // 保持和 AutoImport 一致
    }),
  ],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)), // 这部分没问题
    },
  },
  css: {
    preprocessorOptions: {
      scss: {
        // 修复问题2：调整导入顺序，先导入 Element Plus 原生变量，再导入自定义变量，最后覆盖样式
        additionalData: `


          @use "@/styles/var.scss" as *;

          @use "@/styles/element/index.scss" as *;
        `,
        // 解决 Windows 系统路径分隔符问题（可选，但建议加）
        charset: false,
      },
    },
  },
})
