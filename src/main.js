import Vue from 'vue'
import router from './router'
import App from './App.vue'


Vue.config.productionTip = false

import { generateUrl } from '@nextcloud/router';
const globalStore = {
  chores: [],
  team: {
    id: null,
    name: 'unknown',
  },
  loadChoresData: async function() {
    return fetch(generateUrl(`/apps/chores/api/v1.0/team/${this.team.id}/chores`))
      .then(response => {
        return response.json();
      })
      .then(data => {
        this.chores = data;
      });
  },
  saveChoresData: async function(updatedChore) {
    return fetch(
      generateUrl(`/apps/chores/api/v1.0/team/${this.team.id}/chores/${updatedChore.id}`),
      {
        method: 'PATCH',
        body: JSON.stringify(updatedChore),
        headers: {
          'content-type': 'application/json',
        },
      })
      .then(response => {
        return response.json();
      })
      .then(updatedChore => {
        const choreIndex = this.chores.findIndex(c => c.id === updatedChore.id);
        console.log(`update chores: ${choreIndex}`, updatedChore);
        if (choreIndex !== -1) {
          const cloned = this.chores.slice();
          cloned[choreIndex] = updatedChore;
          this.chores = cloned;
        }
      });
  },

  loadTeamData: async function() {
    return fetch(generateUrl('/apps/chores/api/v1.0/team'))
      .then(response => {
        return response.json();
      })
      .then(data => {
        this.team = data;
      });
  },

  choreById: function(choreId) {
    return this.chores.find(chore => chore.id === choreId);
  }
};

new Vue({
  render: h => h(App),
  data: function() {
    return {globalStore}
  },
  el: '#content',
  router,
})
