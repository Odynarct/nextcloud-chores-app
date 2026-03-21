import { getCurrentUser } from '@nextcloud/auth';
import { generateUrl } from '@nextcloud/router';
import { v4 as uuid } from '@lukeed/uuid';
import { reactive } from 'vue';

const API_BASE = '/apps/chores/api/v1.0';

function get(url) {
  return fetch(
    generateUrl(API_BASE + url)
  );
}
function send(url, data, method) {
  return fetch(
    generateUrl(API_BASE + url),
    {
      method,
      body: JSON.stringify(data),
      headers: {'content-type': 'application/json'},
    });
}
function post(url, data) {
  return send(url, data, 'POST');
}
function patch(url, data) {
  return send(url, data, 'PATCH');
}
function delete_(url) {
  return send(url, undefined, 'DELETE');
}

export const globalStore = reactive({
  chores: null,
  team: {
    id: null,
    name: 'unknown',
    invites: [],
    membersNameMap: {},
  },
  invites: [],
  haveTeamInfo: false,
  loadChoresData: async function() {
    if (this.team === null || this.team.id === null) {
      return;
    }
    return get(`/team/${this.team.id}/chores`)
      .then(response => {
        return response.json();
      })
      .then(data => {
        this.chores = data;
      });
  },
  saveChoresData: async function(updatedChore) {
    if (updatedChore.id !== (-1)) {
      return this.patchChoresData(updatedChore);
    } else {
      return this.postChoresData(updatedChore);
    }
  },
  patchChoresData: async function(updatedChore) {
    return patch(`/team/${this.team.id}/chores/${updatedChore.id}`,
      updatedChore)
      .then(response => {
        return response.json();
      })
      .then(updatedChore => {
        const choreIndex = this.chores.findIndex(c => c.id === updatedChore.id);
        if (choreIndex !== -1) {
          const cloned = this.chores.slice();
          cloned[choreIndex] = updatedChore;
          this.chores = cloned;
        }
      });
  },
  deleteChore: async function(choreId) {
    return delete_(`/team/${this.team.id}/chores/${choreId}`)
      .then(() => {
        const choreIndex = this.chores.findIndex(c => c.id === choreId);
        if (choreIndex !== -1) {
          const cloned = this.chores.slice();
          cloned.splice(choreIndex, 1);
          this.chores = cloned;
        }
      });
  },
  postChoresData: async function(newChore) {
    return post(`/team/${this.team.id}/chores`,
      {chores: [newChore]})
      .then(response => {
        return response.json();
      })
      .then(postResult => {
        const {result} = postResult;
        if (result[0].success) {
          const cloned = this.chores.slice();
          newChore.id = result[0].id;
          cloned.unshift(newChore);
          this.chores = cloned;
          return newChore;
        }
      });
  },
  submitWork: async function(choreId) {
    const workUuid = uuid();
    return post(`/team/${this.team.id}/work`,
      {work: [
        {
          id: workUuid,
          work_time: new Date(),
          chore_id: choreId,
          member: getCurrentUser().uid,
        },
      ]})
      .then(() => {
        this.loadTeamData();
        this.loadChoresData();
      })
    ;
  },
  loadWorklog: async function() {
    if (this.team === null || this.team.id === null) {
      return;
    }
    return get(`/team/${this.team.id}/work`)
      .then(response => {
        return response.json();
      })
      .then(data => {
        this.worklog = data.worklog;
      });
  },

  createNewTeam: async function(team) {
    return post('/team', team)
      .then(async(response) => {
        if (response.status === 201) {
          this.team = await response.json();
          this.haveTeamInfo = true;
        }
      });
  },

  loadTeamData: async function() {
    return get('/team')
      .then(async(response) => {
        if (response.status === 200) {
          const team = await response.json();
          this.updateTeamData(team);
        } else if (response.status === 204){
          this.team = null;
          this.haveTeamInfo = true;
          this.getOwnInvitations();
        }
      });
  },

  updateTeamData: function(team) {
    team.membersNameMap = {};
    team.members.forEach(m => {
      team.membersNameMap[m.member] = m.displayName;
    });
    this.team = team;
    this.haveTeamInfo = true;
  },

  mapUserName: function(username) {
    const displayName = this.team.membersNameMap[username];
    return displayName || username;
  },

  haveChoresData: function() {
    return this.chores !== null;
  },

  choreById: function(choreId) {
    return this.chores?.find(chore => chore.id === choreId);
  },

  createUserInvitation: function(userId) {
    return post(`/team/${this.team.id}/invites`, {userId})
      .then((res) => {
        this.loadTeamData();
        return res;
      });
  },

  canUserBeInvited: function(userId) {
    if (this.team.membersNameMap[userId]) return false;
    if (this.team.invites.find((invite) => (invite.userId === userId))) {
      return false;
    }
    return true;
  },

  getOwnInvitations: function() {
    return get('/account/invites')
      .then(response => response.json())
      .then(data => {
        this.invites = data;
      });
  },
  acceptInvitation: function(invitation) {
    return post('/account/invites/accept', invitation)
      .then(response => response.json())
      .then(data => {
        this.updateTeamData(data);
      });
  },
  removeUserFromTeam: function(teamId, userId) {
    return delete_(`/team/${this.team.id}/members/${userId}`)
      .then((res) => {
        this.loadTeamData();
        return res;
      });
  },

});
