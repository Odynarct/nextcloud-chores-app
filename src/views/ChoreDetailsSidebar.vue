<template>
<div class="chore-details" v-if="editChore">
<AppSidebar
  :title="editChore.name"
  :title-editable="true"
  >
<div class="sidebar-details-content">

<div class="sidebar-entry">
  <div class="sidebar-entry-label">
    Due:
  </div>
  <div class="sidebar-entry-field">
    <DatetimePicker v-model="due" />
  </div>
</div>

<div class="sidebar-entry">
  <div class="sidebar-entry-label">
    Repeat:
  </div>
  <div class="sidebar-entry-field">
    <input v-model="editChore['isRepeating']" type="checkbox" name="isrepeat">
  </div>
</div>

<div class="sidebar-entry" v-if="editChore['isRepeating']">
  <div class="sidebar-entry-label">
    Schedule:
  </div>
  <div class="sidebar-entry-field">
    <select v-model="editChore.schedule">
    <option value="o:1">on-demand</option>
    <optgroup label="daily">
    <option value="d:1">everyday</option>
    <option value="d:2">every 2 days</option>
    <option value="d:3">every 3 days</option>
    <option value="d:4">every 4 days</option>
    <option value="d:5">every 5 days</option>
    <option value="d:6">every 6 days</option>
    </optgroup>
    <optgroup label="weekly">
    <option value="w:1">every week</option>
    <option value="w:2">every 2 weeks</option>
    <option value="w:3">every 3 weeks</option>
    <option value="w:4">every 4 weeks</option>
    </optgroup>
    <optgroup label="monthly">
    <option value="m:1">monthly</option>
    <option value="m:2">2-monthly</option>
    <option value="m:3">quarterly</option>
    <option value="m:6">biannual</option>
    </optgroup>
    <optgroup label="yearly">
    <option value="m:12">annual</option>
    </optgroup>
    </select>
  </div>
</div>


<div class="sidebar-entry" v-if="canConstrain">
  <div class="sidebar-entry-label">
  </div>
  <div class="sidebar-entry-field">
    <input v-model="editChore['isRepeating']" type="checkbox" name="isrepeat">
    {{constraintText}}
  </div>
</div>

<div>
  <button class="primary" :disabled="!modified">
    Save changes
  </button>
</div>
</div>
<div class="muted">
edit: {{ JSON.stringify(editChore) }}
</div>
<div class="muted">
{{ JSON.stringify(chore) }}
</div>
</AppSidebar>
</div>
</template>

<script>

import { AppSidebar, DatetimePicker } from '@nextcloud/vue';

const WEEKDAY_NAMES = [
  'Sunday',
  'Monday',
  'Tuesday',
  'Wednesday',
  'Thursday',
  'Friday',
  'Saturday',
];

export default {
  name: 'ChoreDetailsSidebar',
  props: {
    choreId: {
      type: Number,
      required: true,
    },
  },
  components: {
    AppSidebar,
    DatetimePicker,
  },
  watch: {
    chore() {
      if (this.editChore && this.editChore.id === this.chore.id) {
        return
      }
      const clone = JSON.parse(JSON.stringify(this.chore));
      clone.isRepeating = !this.chore.repeat.match(/^s:/);
      clone.schedule = this.chore.repeat.split(":").slice(0,2).join(":");
      Object.assign(this.editChore, clone);
    },
  },
  data() {
    return {
      store: this.$root.$data.globalStore,
      editChore: {
        name: '',
        isRepeating: false,
        schedule: "s:0:-",
        due: new Date(),
      },
    }
  },
  mounted() {
  },
  computed: {
    chore: function() {
      return this.store.choreById(this.$props.choreId);
    },
    due: {
      get() {
      console.log("get()", this.editChore);
        return new Date(this.editChore.due);
      },
      set(value) {
      console.log("set()", value);
        this.editChore.due = value.toISOString();
      },
    },
    modified: function() {
      console.log("compare", this.chore.repeat ,`${this.editChore.schedule}:-`);
      return this.chore.repeat !== `${this.editChore.schedule}:-`;
    },
    canConstrain: function() {
      const unit = this.editChore.schedule.split(':')[0];
      return unit === 'w' || unit === 'm';
    },
    constraintText: function() {
      const unit = this.editChore.schedule.split(':')[0];
      if (unit === 'w') {
        const weekday = this.due.getDay() % 7;
        const weekdayName = WEEKDAY_NAMES[weekday];
        return `always on a ${weekdayName}`;
      }
      if (unit === 'm') {
        const dayOfMonth = this.due.getDate();
        return `always on the ${dayOfMonth}. of the month`;
      }
      return '-';
    },
  },
}

</script>

<style>
.sidebar-entry {
  margin: 1rem 0;
  display: flex;
  flex-direction: row;
}
.sidebar-entry-label {
  flex-shrink: 0;
  padding: 0.5rem;
}
.sidebar-entry-field {
  flex-grow: 1;
}
.sidebar-details-content {
margin: 10px;
}
.muted {
  margin-top: 15em;
  color: #ddd;
}
</style>
