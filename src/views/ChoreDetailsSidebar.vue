<template>
<div class="chore-details" v-if="editChore">
<AppSidebar
  :title="chore.name"
  :title-editable="true"
  >
<div class="sidebar-details-content">

<div class="sidebar-entry">
  <div class="sidebar-entry-label">
    Repeat:
  </div>
  <div class="sidebar-entry-field">
    <input v-model="editChore.isRepeating" type="checkbox" name="isrepeat">
  </div>
</div>

<div class="sidebar-entry" v-if="editChore.isRepeating">
  <div class="sidebar-entry-label">
    Repeat:
  </div>
  <div class="sidebar-entry-field">
    <select>
    <option>on-demand</option>
    <option>everyday</option>
    <option>every 2 days</option>
    <option>every 3 days</option>
    <option>every 4 days</option>
    <option>every 5 days</option>
    <option>every 6 days</option>
    <option>every week</option>
    <option>every 2 weeks</option>
    <option>every 3 weeks</option>
    <option>every 4 weeks</option>
    <option>monthly</option>
    <option>2-monthly</option>
    <option>quarterly</option>
    <option>biannual</option>
    <option>annual</option>
    </select>
  </div>
</div>


<div class="sidebar-entry">
  <div class="sidebar-entry-label">
    Due:
  </div>
  <div class="sidebar-entry-field">
    <DatetimePicker v-model="due" />
  </div>
</div>

<div>
  <button class="primary">
    Save changes
  </button>
</div>
</div>
<div class="muted">
{{ JSON.stringify(chore) }}
<br>
due: {{ chore.due }}
</div>
</AppSidebar>
</div>
</template>

<script>

import { AppSidebar, DatetimePicker } from '@nextcloud/vue';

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
      this.editChore = JSON.parse(JSON.stringify(this.chore));
      this.editChore.isRepeating = !this.editChore.repeat.match(/^s:/);
    },
  },
  data() {
    return {
      store: this.$root.$data.globalStore,
      editChore: null,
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
