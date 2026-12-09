import { createApp } from "vue";
import { store } from "./store/store.js";
import App from "./App.vue";

import { library } from "@fortawesome/fontawesome-svg-core";
import {
  faTable,
  faBars,
  faSpinner,
  faFileExport,
  faSave,
  faHistory,
  faSort,
  faSortUp,
  faSortDown,
  faEdit,
} from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/vue-fontawesome";

library.add(
  faTable,
  faBars,
  faSpinner,
  faFileExport,
  faSave,
  faHistory,
  faSort,
  faSortUp,
  faSortDown,
  faEdit,
);

const app = createApp(App);
app.use(store);
app.component("font-awesome-icon", FontAwesomeIcon);
app.mount("#app");
