import { createApp } from "vue";
import { store } from "./store/store.js";
import App from "./App.vue";

import { library } from "@fortawesome/fontawesome-svg-core";
import {
  faTable,
  faBars,
  faSortAmountDown,
  faSortAmountUp,
  faSpinner,
  faFileExport
} from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/vue-fontawesome";

library.add(
  faTable,
  faBars,
  faSortAmountDown,
  faSortAmountUp,
  faSpinner,
  faFileExport
);

const app = createApp(App);
app.use(store);
app.component("font-awesome-icon", FontAwesomeIcon);
app.mount("#app");
