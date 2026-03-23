<template>
<div>
  <h2>Team Overview - {{store.team.name}}</h2>
  <h3>Members</h3>
  <table>
    <tr v-for="(member) in store.team.members" :key="member.member">
      <td class="user-points-cell">
        {{ member.points }} 🎈 points
      </td>
      <td>
      <NcUserBubble
        :size="48"
        :user="member.member"
        :displayName="member.displayName"
        >
        <template #name v-if="member.member !== store.team.owner">
          <a href="#"
             title="Remove user"
             class="icon-close remove-member"
             @click="openConfirmDeleteModal(member)" ></a>
        </template>
        <template #name v-if="member.member === store.team.owner">
          <span href="#"
             title="Owner"
             class="icon-user-admin remove-member"
></span>
        </template>
      </NcUserBubble>
      </td>
    </tr>
  </table>
  <h3>Invitations</h3>
  <div v-if="store.team.invites.length > 0">
    <p>The following users are currently invited:</p>
    <ul>
      <li v-for="(invitee) in store.team.invites" :key="(invitee.userId)">
        <NcUserBubble
          :size="48"
          :user="invitee.userId"
          :displayName="invitee.userId"
          >
        <template #name>
          <a href="#"
             title="Cancel invite"
             class="icon-close remove-member"
             @click="openConfirmDeleteModal({member: invitee.userId})" ></a>
        </template>
      </NcUserBubble>
      </li>
    </ul>
  </div>
  <div>
    <NcSelectUsers inputLabel="Invite user:"
                   keep-open
                   :loading="inviteCandidatesLoading"
                   placeholder="Select a user to invite"
                   :options="validInviteCandidates"
                   @search="updateInviteCandidates"
                   @update:modelValue="inviteUser" />
  </div>
  <NcModal v-if="modalConfirmDelete" @close="closeConfirmDeleteModal">
    <div class="modal__content">
      <div class="modal-title">
        Confirm removal of user from team
      </div>
      <div class="modal-body">
        Remove user from team "{{ store.team.name }}":
        <NcUserBubble
          :size="48"
          :user="modalConfirmDelete.member"
          :displayName="modalConfirmDelete.displayName"
          />
      </div>
      <div class="modal-buttons">
        <button class="" @click="closeConfirmDeleteModal">Cancel</button>
        <button class="error primary" @click="removeUser(modalConfirmDelete.member)">Remove user from team</button>
      </div>
    </div>
  </NcModal>
</div>
</template>

<script>

import { generateOcsUrl } from '@nextcloud/router';
import NcModal from '@nextcloud/vue/components/NcModal';
import NcUserBubble from '@nextcloud/vue/components/NcUserBubble';
import NcSelectUsers from '@nextcloud/vue/components/NcSelectUsers';
import { globalStore } from '../store';

const SHARE_TYPE_USER = 0;

export default {
  name: 'TeamOverview',
  components: {
    NcModal,
    NcUserBubble,
    NcSelectUsers,
  },
  data() {
    return {
      store: globalStore,
      inviteCandidates: [],
      inviteCandidatesLoading: false,
      modalConfirmDelete: undefined,
    }
  },
  mounted: async function() {
    this.store.loadTeamData();
  },
  computed: {
    validInviteCandidates() {
      return this.inviteCandidates.filter((c) => this.store.canUserBeInvited(c.user));
    },
  },
  methods: {
    inviteUser(user) {
      this.store.createUserInvitation(user.user);
      return false;
    },
    async updateInviteCandidates(searchString) {
      this.inviteCandidatesLoading = true;
      // TODO: add debounce:
      const params = new URLSearchParams({
        itemType: 'chores_team',
        search: searchString,
      });
      const url = new URL(generateOcsUrl('apps/files_sharing/api/v1/sharees'));
      url.search = params;
      const response = await fetch(url, {
        headers: {
          'Accept': 'application/json',
          'OCS-APIRequest': 'true',
        },
      });
      const result = await response.json();
      const candidates = result.ocs.data.exact.users.concat(
        result.ocs.data.users,
      );
      this.inviteCandidates = candidates
        .filter((item) => item.value.shareType === SHARE_TYPE_USER)
        .map((item) => ({
          id: `${item.value.shareType}-${item.value.shareWith}`,
          displayName: item.label,
          isNoUser: false,
          subname: item.shareWithDisplayNameUnique,
          user: item.value.shareWith,
        }));
      this.inviteCandidatesLoading = false;
    },
    openConfirmDeleteModal(user) {
      this.modalConfirmDelete = user;
    },
    closeConfirmDeleteModal() {
      this.modalConfirmDelete = undefined;
    },
    removeUser(userId) {
      this.store.removeUserFromTeam(this.store.team.id, userId);
      this.modalConfirmDelete = undefined;
      return false;
    },
  },
}
</script>

<style>
.user-points-cell {
  padding: 0 1rem;
}

.remove-member {
  height: 100%;
  display: block;
  margin-right: .5rem;
}
h3 {
  font-weight: bold;
}
.modal__content {
  margin: 2rem;
  display: flex;
  flex-direction: column;
}

.modal-title {
  font-weight: bold;
  margin-bottom: 1rem;
}

.modal-buttons {
  margin-top: 2rem;
  text-align: right;
}
</style>
