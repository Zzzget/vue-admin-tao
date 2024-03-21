import { defineStore } from 'pinia';
import { ref } from 'vue';

export const useUsersStore = defineStore('users', () => {
  let token = ref(null);
  function emptyToken() {
    token.value = null;
  }
  return { token, emptyToken };
});
