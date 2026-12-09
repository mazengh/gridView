import Vue from "vue";
import { createStore } from "vuex";

import grid from "./modules/grid";
import firebase from "./modules/firebase";
import { firebaseMutations } from "vuexfire";

export const store = createStore({
  mutations: { ...firebaseMutations },
  modules: {
    grid,
    firebase,
  },
});
