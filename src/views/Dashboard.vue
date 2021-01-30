<template>
<div>
  <h1>Dashboard - {{team.name}}</h1>
  <ul>
    <li v-for="(chore) in chores" :key="chore.id">
      {{chore.name}}
      <UserBubble :user="chore.assignee" />
    </li>
  </ul>
</div>
</template>

<script>

import { generateUrl } from '@nextcloud/router';
import { UserBubble } from '@nextcloud/vue';

export default {
  name: 'Dashboard',
  components: {
    UserBubble,
  },
  data() {
    return {
      team: {
        id: null,
        name: 'unknown',
      },
      chores: [],
    }
  },
  mounted: async function() {
    await this.loadTeamData();
    this.loadChoresData();
  },
  methods: {
    loadChoresData: async function() {
      return fetch(generateUrl(`/apps/chores/api/v1.0/team/${this.team.id}/chores`))
      .then(response => {
        return response.json();
      })
      .then(data => {
        this.chores = data;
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
  },
}
</script>
