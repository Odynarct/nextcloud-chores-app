<template>
<div>
  <h2>History - {{store.team.name}}</h2>
  <table v-if="events.length > 0" class="history-list">
    <thead>
      <tr>
        <th class="header-avatar">
          Avatar
        </th>
        <th class="header-title">
          Username / Chore
        </th>
        <th class="header-time">
          Time
        </th>
      </tr>
    </thead>
    <tbody>
      <tr v-for="(event) in events" :key="event.id">
        <td class="cell-avatar">
          <NcAvatar :user="event.member"
            :display-name="getUserDisplayName(event.member)"
            :size="34" />
        </td>
        <td class="cell-title">
          <div class="cell-twoline">
            {{ getUserDisplayName(event.member) }}
          </div>
          <div class="cell-twoline">
            {{ event.points }} 🎈 - {{ event.name }}
          </div>
        </td>
        <td class="cell-time">
          <span class="time-extra" :title="event.work_time">
            {{ formatRelative(event.work_time) }}
          </span>
        </td>
      </tr>
    </tbody>
  </table>
</div>
</template>

<script>

import NcAvatar from '@nextcloud/vue/components/NcAvatar';
import { useFormatRelativeTime } from '@nextcloud/vue/composables/useFormatDateTime';
import { globalStore } from '../store';

export default {
  name: 'Dashboard',
  components: {
    NcAvatar,
  },
  props: {
    mode: String,
  },
  data() {
    return {
      store: globalStore,
    }
  },
  mounted: async function() {
    this.store.loadWorklog();
  },
  computed: {
    events() {
      return this.store.worklog || [];
    },
  },
  methods: {
    formatRelative(dt) {
      return useFormatRelativeTime(new Date(dt));
    },
    getUserDisplayName(username) {
      return this.store.mapUserName(username);
    },
  },
}
</script>

<style scoped>
.history-list thead {
  display: none;
}
.history-list .header-avatar, .history-list .cell-avatar  {
  width: 3rem;
}
.history-list .header-title, .history-list .cell-title  {
  min-width: 4rem;
  max-width: 100%;
}
.history-list .header-time, .history-list .cell-time {
  width: 4rem;
  text-align: right;
}
.history-list .cell-time {
  color: #999999;
  vertical-align: top;
}

.history-list tr:hover {
  background-color: transparent;
}

.history-list {
  width: 100%;
}

.history-list th, .history-list td {
  padding: 10px;
}

</style>
