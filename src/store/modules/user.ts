import { defineStore } from 'pinia';
import { ref } from 'vue';

export const useUsersStore = defineStore(
  'userInfo'
  , () => {
    const token = ref('');
    const adminName = ref('');
    const setToken = (newToken: string) => (token.value = newToken)
    const setAdminName = (newAdminName: string) => (adminName.value = newAdminName)
    const resetUserInfo = () => {
      token.value = '';
      adminName.value = '';
    };
    return { token, setToken, adminName, setAdminName, resetUserInfo };
  },
  {
    persist: true
  }
);
