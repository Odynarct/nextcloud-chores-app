<template>
  <NcContent app-name="chores">
    <NcAppNavigation v-if="store.haveTeamInfo && userHasTeam">
      <template #list>
        <NcAppNavigationNew text="Add new Chore" button-class="icon-add" @click="addNewChore" />
        <NcAppNavigationItem :title="`Team - ${store.team.name}`" :pinned="false"
        icon="icon-contacts-dark" :open="false" :allow-collapse="true"
        to="/" />
        <NcAppNavigationItem title="All Chores" :pinned="false"
        icon="icon-menu" :open="false" :allow-collapse="true"
        to="/all" />
        <NcAppNavigationItem title="Overdue" :pinned="false"
        icon="icon-error" :open="false" :allow-collapse="true"
        to="/overdue" >
          <CounterBubble slot="counter" :highlighted="true" v-show="overdueChoresCount > 0">
            {{overdueChoresCount}}
          </CounterBubble>
        </NcAppNavigationItem>
        <NcAppNavigationItem title="Upcoming" :pinned="false"
        icon="icon-calendar-dark" :open="false" :allow-collapse="true"
        to="/upcoming" />
        <NcAppNavigationItem title="History" :pinned="false"
        icon="icon-history" :open="false" :allow-collapse="true"
        to="/history" />
      </template>
      <template #footer>
        <NcAppNavigationItem title="Settings" icon="icon-settings" />
      </template>
    </NcAppNavigation>
    <NcAppContent v-if="store.haveTeamInfo && userHasTeam">
      <div class="app-body">
        <router-view></router-view>
      </div>
    </NcAppContent>

    <NcAppNavigation v-if="store.haveTeamInfo && !userHasTeam">
      <template #list>
        <NcAppNavigationNew text="Create new team" button-class="icon-add" />
        <NcAppNavigationItem title="Invitations" class="active">
          <CounterBubble slot="counter" :highlighted="false">
            {{store.invites.length}}
          </CounterBubble>
        </NcAppNavigationItem>
      </template>
      <template #footer>
        <NcAppNavigationItem title="Settings" icon="icon-settings" />
      </template>
    </NcAppNavigation>
    <NcAppContent v-if="store.haveTeamInfo && !userHasTeam">
      <div class="app-body no-team-info">
        <div class="icon-no-team" role="img"></div>
        <div class="create-team-area">
        <strong>
        You're not part of any team yet
        </strong>

        <div v-if="store.invites.length >= 1">
          <ul>
            <li v-for="(invite) in store.invites" :key="invite.teamId">
              <h2>
                Join team "{{invite.teamName}}"
              </h2>
              <p>
                Join this team by accepting the invitation:
              </p>
              <button class="primary" @click="acceptInvite(invite)">
                Accept invitation from team "{{invite.teamName}}"
              </button>
            </li>
          </ul>
        </div>

        <h2>
          Create new team
        </h2>
        <p>
          Create a new team to get started or ask someone for an invitation.
        </p>
        <div>
          <form>
            <input class="no-close" type="text" placeholder="Team name"
            v-model="newTeamName" required />
            <input type="submit" class="icon-confirm" value=" "
            @click="createTeam" />
          </form>
        </div>

        <div v-if="store.invites.length === 0">
          <h3>
            Join an existing Team
          </h3>
          <p>
            There are no pending invitations.
          </p>
        </div>


        </div>
      </div>
    </NcAppContent>
    <router-view name="sidebar" :visible="true" />
  </NcContent>
</template>

<script>
import { NcContent } from '@nextcloud/vue'
import NcAppContent from '@nextcloud/vue/dist/Components/NcAppContent'
import { NcAppNavigation, NcAppNavigationItem, NcAppNavigationNew } from '@nextcloud/vue'
import { isOverdue } from './logic';

export default {
  name: 'App',
  components: {
    NcAppContent,
    NcAppNavigation,
    NcAppNavigationItem,
    NcAppNavigationNew,
    NcContent,
  },
  data() {
    return {
      store: this.$root.$data.globalStore,
      newTeamName: "",
      now: new Date(),
    }
  },
  methods: {
    createTeam() {
      if (!this.newTeamName || this.newTeamName === '') {
        return false;
      }
      this.store.createNewTeam({
        name: this.newTeamName,
      });
      return false;
    },
    acceptInvite(invite) {
      this.store.acceptInvitation(invite);
    },
    addNewChore() {
      this.$router.push("/all/chore/new");
    },
  },
  mounted: async function() {
    await this.store.loadTeamData();
    await this.store.loadChoresData();
  },
  computed: {
    userHasTeam() {
      return this.store.team !== null;
    },
    overdueChoresCount() {
      return this.store.chores.filter(c => isOverdue(c, this.now)).length;
    },
  },
}
</script>

<style>
.app-body {
  /*font-family: Avenir, Helvetica, Arial, sans-serif;*/
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  /*text-align: center;*/
  color: #2c3e50;
  margin-top: 60px;
  padding: 15px;
}
.icon-no-team {
  background-image: url(../img/app_grey.svg);
  background-size: 64px;
  width: 64px;
  height: 64px;
}
.no-team-info {
  padding: 1rem;
  height: 60%;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
}
.create-team-area {
  margin: 0 auto;
  text-align: center;
}
.no-team-info h2, .no-team-info h3 {
  margin-top: 2rem;
}
</style>
