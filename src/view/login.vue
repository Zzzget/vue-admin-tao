<template>
  <div class="login_container">
    <div class="avatat_box">
      <img src="@/assets/image/QQ图片20220214191622.jpg" alt="图片" />
    </div>
    <el-form
      ref="ruleFormRef"
      style="width: 300px"
      :model="infoForm"
      status-icon
      :rules="rules"
      label-width="auto"
      class="demo-ruleForm"
    >
      <el-form-item label="账号" prop="account">
        <el-input v-model="infoForm.account" type="input" />
      </el-form-item>
      <el-form-item label="密码" prop="password">
        <el-input v-model="infoForm.password" type="password" show-password />
      </el-form-item>
      <el-form-item>
        <div class="buttonStyle">
          <el-button :loading="loading" type="primary" @click="submitForm()">登录</el-button>
        </div>
      </el-form-item>
    </el-form>
  </div>
</template>

<script setup lang="ts" name="Login">
import { getCurrentInstance, reactive, ref } from 'vue';
import type { FormInstance, FormRules } from 'element-plus';
import APIManger from '@/APIManger';
import { useUsersStore } from '@/store';
import { useRouter } from 'vue-router';

const router = useRouter();
const { appContext }: any = getCurrentInstance();
const globalProxy = appContext.config.globalProperties;
const ruleFormRef = ref<FormInstance>();
const loading = ref(false);

const infoForm = reactive({
  account: 'care',
  password: '123456'
});

const rules = reactive<FormRules<typeof infoForm>>({
  account: [{ required: true, trigger: 'blur', message: '麻瓜，我需要账号' }],
  password: [
    { required: true, trigger: 'blur', message: '麻瓜，我需要密码' },
    { min: 6, max: 12, trigger: 'blur', message: '麻瓜，密码长度是6-12个字符' }
  ]
});

const userStore = useUsersStore();

const submitForm = () => {
  loading.value = true;
  setTimeout(() => {
    APIManger.loginServe({
      account: infoForm.account,
      password: infoForm.password
    })
      .then((res: any) => {
        globalProxy.$message({
          message: '登录成功',
          type: 'success'
        });
        userStore.setToken(res.data.token);
        router.replace('/home');
      })
      .finally(() => {
        loading.value = false;
      });
  }, 1000);
};
</script>

<style lang="scss" scoped>
.login_container {
  background-image: url('@/assets/image/index_background.jpg');
  background-size: 100% 100%;
  height: 100%;
  align-items: center;
}

.avatat_box {
  height: 130px;
  width: 130px;
  border: 1px solid #eee;
  border-radius: 50%;
  padding: 10px;
  box-shadow: 0 0 10px #ddd;
  margin: 0.625rem auto;
  // left: 50%;
  // transform: translate(-50%, -50%);
  background-color: #fff;

  img {
    width: 100%;
    height: 100%;
    border-radius: 50%;
    background-color: #eee;
  }
}

.buttonStyle {
  display: flex;
  flex: 1;
  justify-content: flex-end;
}
</style>
