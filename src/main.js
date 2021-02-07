import Vue from 'vue'

import App from './App.vue'
import router from './router'
import globalStore from './store'

Vue.config.productionTip = false

new Vue({
  render: h => h(App),
  data: function() {
    return {globalStore}
  },
  el: '#content',
  router,
})
