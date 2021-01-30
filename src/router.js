import Vue from 'vue'
import VueRouter from 'vue-router'

Vue.use(VueRouter);

//const Dashboard = () => import('./views/Dashboard.vue');
import Dashboard from './views/Dashboard.vue';

export default new VueRouter({
  routes: [
    {
      path: '/',
      components: {
        default: Dashboard,
      },
      props: true,
      name: 'dashboard',
    },
    {
      path: '/all',
      components: {
        default: Dashboard,
      },
      props: true,
      name: 'dashboard',
    },
  ],
});
