import { defineStore } from 'pinia';
import { ref } from 'vue';

export const useUsersStore = defineStore(
  'userInfo'
  , () => {
    const token = ref('');
    const setToken = (newToken: string) => (token.value = newToken)
    return { token, setToken };
  },
  {
    persist: true
  }
);
