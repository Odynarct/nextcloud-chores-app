<template>
<div>
  <h2>Dashboard - {{store.team.name}}</h2>
  <table v-if="chores.length > 0" class="chores-list">
    <thead>
      <tr>
        <th class="header-points">
          Points
        </th>
        <th class="header-name">
          Title
        </th>
        <th class="header-assignee">
          Assignee
        </th>
        <th class="header-due">
          <div class="cell-twoline">
            Due Date
          </div>
          <div class="cell-twoline">
            <span class="icon icon-calendar-dark"></span>
            Repeat
          </div>
        </th>
      </tr>
    </thead>
    <tbody>
      <tr v-for="(chore) in chores" :key="chore.id" @click="gotoLink(chore.id)">
        <td class="cell-points">
          {{chore.points}} 🎈
        </td>
        <td class="cell-title">
          <router-link class="fill-cell" :to="getLink(chore.id)">
            {{chore.name}}
          </router-link>
        </td>
        <td class="cell-assignee">
          <UserBubble
            :size="36"
            :user="chore.assignee"
            :displayName="chore.assignee"
          />
        </td>
        <td class="cell-due">
          <div class="cell-twoline" :title="formatDueDateAbsolute(chore)">
            {{formatDueDateRelative(chore)}}
            <span v-if="isOverdue(chore)" class="icon icon-error overdue-marker"> </span>
          </div>
          <div class="cell-twoline cell-repeat">
            <span class="icon icon-calendar-dark"></span>
            {{formatRepeat(chore.repeat)}}
          </div>
        </td>
      </tr>
    </tbody>
  </table>
</div>
</template>

<script>

import { UserBubble } from '@nextcloud/vue';

export default {
  name: 'Dashboard',
  components: {
    UserBubble,
  },
  props: {
    mode: String,
  },
  data() {
    return {
      store: this.$root.$data.globalStore,
      now: new Date(),
    }
  },
  mounted: async function() {
    await this.store.loadTeamData();
    this.store.loadChoresData();
  },
  computed: {
    chores() {
      return this.filter(this.store.chores, this.mode);
    },
  },
  methods: {
    filter(chores, mode) {
      const result = [];
      chores.forEach(chore => {
        if (mode === 'all') {
          result.push(chore)
        } else if (mode === 'overdue') {
          if (this.isOverdue(chore)) {
            result.push(chore)
          }
        } else if (mode === 'upcoming') {
          if (this.daysUntilDueDate(chore, this.now) <= 2) {
            result.push(chore)
          }
        } else {
          result.push(chore)
        }
      });
      return result;
    },
    formatDueDateAbsolute(chore) {
      return chore.due;
    },
    daysUntilDueDate(chore, now) {
      const MILLIS_PER_DAY = (3600 * 1000 * 24);
      const diff = new Date(chore.due) - now;
      return Math.round(diff / MILLIS_PER_DAY);
    },
    calcDue(chore) {
      const days = this.daysUntilDueDate(chore, this.now);
      if (chore.repeat.startsWith('o:')) {
        return ['on-demand', false];
      }
      if (days === -1) {
        return ['yesterday', true];
      }
      if (days === 0) {
        return ['today', false];
      }
      if (days === 1) {
        return ['tomorrow', false];
      }
      if (days < (-1)) {
        return [`${-days} days ago`, true];
      }
      if (days > 1) {
        return [`in ${days} days`, false];
      }
      return ['', false];
    },
    formatDueDateRelative(chore) {
      const [msg, ] = this.calcDue(chore);
      return msg;
    },
    isOverdue(chore) {
      const [, overdue] = this.calcDue(chore);
      return overdue;
    },
    formatRepeat(repeat) {
      if (repeat.startsWith('s:')) {
        return '-';
      }
      if (repeat.startsWith('o:')) {
        return 'indefinitely';
      }
      const [unit, length,] = repeat.split(':');
      if (unit === 'd') {
        return `every ${length} days`;
      }
      if (unit === 'w') {
        return `every ${length} weeks`;
      }
      if (unit === 'm') {
        return `every ${length} months`;
      }
      return '';
    },
    gotoLink(choreId) {
      this.$router.push(this.getLink(choreId));
    },
    getLink(choreId) {
      return `/${this.mode}/chore/${choreId}`;
    },
  },
}
</script>

<style scoped>
.chores-list .icon {
  display: inline-block;
}
.chores-list .header-points, .chores-list .cell-points  {
  width: 4rem;
}
.chores-list .header-name, .chores-list .cell-name  {
  min-width: 4rem;
  max-width: 100%;
}
.chores-list .header-assignee, .chores-list .cell-assignee  {
  max-width: 4rem;
}
.chores-list .header-due, .chores-list .cell-due {
  max-width: 3rem;
}

.chores-list .cell-points {
  text-align: right;
}

.chores-list td {
  cursor: pointer;
}

.chores-list .fill-cell {
  display: block;
  overflow: ellipsis;
  padding-top: 6px;
  padding-bottom: 6px;
}

.chores-list .cell-repeat{
  color: #777;
}
.chores-list .overdue-marker {
}

.chores-list {
  width: 100%;
  //table-layout: fixed;
}

.chores-list th, .chores-list td {
  padding: 6px;
  border-bottom: 1px solid var(--color-border-dark);
}
</style>
