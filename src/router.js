import { createRouter, createWebHashHistory } from 'vue-router'

//const Dashboard = () => import('./views/Dashboard.vue');
import Dashboard from './views/Dashboard.vue';
import History from './views/History.vue';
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

export const router = createRouter({
  history: createWebHashHistory(),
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
    {
      path: '/history',
      components: {
        default: History,
        sidebar: Sidebar,
      },
      props: true,
      name: 'history',
    },
    dashboard('all'),
    dashboard('overdue'),
    dashboard('upcoming'),
  ],
});
