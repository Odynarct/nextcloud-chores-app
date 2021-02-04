<template>
  <Content app-name="chores">
    <AppNavigation>
      <template #list>
        <AppNavigationNew text="Add new Chore" button-class="icon-add" />
        <AppNavigationItem title="Overview" :pinned="false"
        icon="icon-home" :open="false" :allow-collaps="true"
        to="/" />
        <AppNavigationItem title="All Chores" :pinned="false"
        icon="icon-menu" :open="false" :allow-collaps="true"
        to="/all" />
        <AppNavigationItem title="Overdue" :pinned="false"
        icon="icon-error" :open="false" :allow-collaps="true"
        to="/overdue" >
          <AppNavigationCounter slot="counter" :highlighted="true">
            5
          </AppNavigationCounter>
        </AppNavigationItem>
        <AppNavigationItem title="Upcoming" :pinned="false"
        icon="icon-calendar-dark" :open="false" :allow-collaps="true"
        to="/upcoming" />
        <AppNavigationItem title="History" :pinned="false"
        icon="icon-history" :open="false" :allow-collaps="true"
        to="/history" />
      </template>
      <template #footer>
        <AppNavigationItem title="Members" icon="icon-contacts-dark" />
        <AppNavigationItem title="Settings" icon="icon-settings" />
      </template>
    </AppNavigation>
    <AppContent>
      <div class="app-body">
        <router-view></router-view>
      </div>
    </AppContent>
    <router-view name="sidebar" :visible="true" />
  </Content>
</template>

<script>
import { Content } from '@nextcloud/vue'
import AppContent from '@nextcloud/vue/dist/Components/AppContent'
import { AppNavigation, AppNavigationCounter, AppNavigationItem, AppNavigationNew } from '@nextcloud/vue'

export default {
  name: 'App',
  components: {
    AppContent,
    AppNavigation,
    AppNavigationCounter,
    AppNavigationItem,
    AppNavigationNew,
    Content,
  }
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
}
</style>
