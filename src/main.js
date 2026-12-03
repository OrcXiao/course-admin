import { createApp } from 'vue'
import '@/assets/fonts/font.css'
import App from './App.vue'
import router from './router'
import ElementPlus from 'element-plus'
import 'element-plus/dist/index.css'
import './assets/css/commom.css'
import CmFormQuery from './components/CmFormQuery/index.vue'
import CmTable from './components/CmTable/index.vue'
import zhCn from 'element-plus/es/locale/lang/zh-cn'

const app = createApp(App)
app.component('CmFormQuery', CmFormQuery)
app.component('CmTable', CmTable)

app
  .use(router)
  .use(ElementPlus, {
    locale: zhCn
  })
  .mount('#app')
