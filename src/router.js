import Vue from 'vue'
import VueRouter from 'vue-router'

Vue.use(VueRouter);

//const Dashboard = () => import('./views/Dashboard.vue');
import Dashboard from './views/Dashboard.vue';
import TeamOverview from './views/TeamOverview.vue';
import ChoreDetailsSidebar from './views/ChoreDetailsSidebar.vue';

import Sidebar from './components/Sidebar.vue';

function dashboard(mode) {
  return {
    path: `/${mode}`,
      components: {
        default: Dashboard,
        sidebar: Sidebar,
      },
      props: {
        default: {
          mode,
        },
      },
      name: `dashboard.${mode}`,
      children: [
        {
          path: 'chore/:choreId',
          name: 'chore.details',
          components: {
            sidebar: ChoreDetailsSidebar,
          },
          props: {
            sidebar: (route) => {
              return {
                choreId: route.params.choreId,
                mode,
              }
            },
          },
        },
      ],
    };
}

export default new VueRouter({
  routes: [
    {
      path: '/',
      components: {
        default: TeamOverview,
        sidebar: Sidebar,
      },
      props: true,
      name: 'dashboard',
    },
    dashboard('all'),
    dashboard('overdue'),
    dashboard('upcoming'),
  ],
});
