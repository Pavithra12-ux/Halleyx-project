import { createRouter, createWebHistory } from "vue-router";
import Home from "../pages/Home.vue";

const routes = [
  { path: "/", name: "Home", component: Home }, 
  { path: "/workflows", name: "WorkflowList", component: () => import("../pages/WorkflowList.vue") }, // workflow list
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

export default router;