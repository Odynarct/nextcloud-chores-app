<template>
<div>
  <h2>Team Overview - {{store.team.name}}</h2>
  <h3>Members</h3>
  <ul>
    <li v-for="(member) in store.team.members" :key="member.member">
      <UserBubble
        :size="48"
        :user="member.member"
        :displayName="member.member"
        >
        <template #title v-if="member.member !== store.team.owner">
          <a href="#"
             title="Remove user"
             class="icon-close remove-member"
             @click="removeUser(member.member)" ></a>
        </template>
      </UserBubble>
    </li>
  </ul>
  <h3>Invitations</h3>
  <div>
    <form>
      <input class="no-close"
             type="text"
             placeholder="Invite User"
             v-model="inviteUsername" required />
      <input type="submit" class="icon-confirm"
             value=" " @click="inviteUser" />
    </form>
  </div>
</div>
</template>

<script>

import { UserBubble } from '@nextcloud/vue';

export default {
  name: 'TeamOverview',
  components: {
    UserBubble,
  },
  data() {
    return {
      store: this.$root.$data.globalStore,
      inviteUsername: "",
    }
  },
  mounted: async function() {
    this.store.loadTeamData();
  },
  methods: {
    inviteUser() {
      console.log(`invite: ${this.inviteUsername}`);
      return false;
    },
    removeUser(username) {
      console.log(`remove: ${username}`);
      return false;
    },
  },
}
</script>

<style>
.remove-member {
  height: 100%;
  display: block;
}
h3 {
  font-weight: bold;
}
</style>
