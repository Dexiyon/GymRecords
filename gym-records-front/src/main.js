import { createApp } from 'vue';
import { createPinia } from 'pinia';
import { VMonthPicker } from 'vuetify/labs/VMonthPicker';
import { VNavigationBtn } from 'vuetify/labs/VNavigationBtn';
import piniaPluginPersistedstate from 'pinia-plugin-persistedstate'
import App from './App.vue';
import '@/assets/common.css';

// Vue-Router
import router from './router';

// Vuetify
import 'vuetify/styles';
import '@mdi/font/css/materialdesignicons.css';

import { createVuetify } from 'vuetify';
const vuetify = createVuetify({
  theme: {
    defaultTheme: 'system'
  },
  components: {
    VMonthPicker,
    VNavigationBtn
  }
});

// Pinia
const pinia = createPinia();
pinia.use(piniaPluginPersistedstate);

const app = createApp(App);

app.use(router);
app.use(vuetify);
app.use(pinia);
app.mount('#app');
