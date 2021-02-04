<template>
<div>
  <h1>Dashboard - {{store.team.name}}</h1>
  <ul>
    <li v-for="(chore) in store.chores" :key="chore.id">
      <router-link :to="`/all/chore/${chore.id}`">
        {{chore.name}}
      </router-link>
      <UserBubble :user="chore.assignee" :displayName="chore.assignee" />
    </li>
  </ul>
</div>
</template>

<script>

import { UserBubble } from '@nextcloud/vue';

export default {
  name: 'Dashboard',
  components: {
    UserBubble,
  },
  data() {
    return {
      store: this.$root.$data.globalStore,
    }
  },
  mounted: async function() {
    await this.store.loadTeamData();
    this.store.loadChoresData();
  },
  methods: {
  },
}
</script>
