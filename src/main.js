import { createApp } from "vue";

import { createPinia } from "pinia";

import router from "./router";

// 引入样式
import "element-plus/dist/index.css";
import "@/styles/index.scss";

import App from "./App.vue";

const app = createApp(App);

app.use(createPinia());
app.use(router);

app.mount("#app");
