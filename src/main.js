import  {creatApp} from 'vue';
import { creatPinia } from "pinia";
import App from './App.vue'

const app = creatApp(App)
const pinia = creatPinia()

app.use(pinia)
app.mount('#app')