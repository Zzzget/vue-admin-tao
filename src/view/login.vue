<template>
  <div class="login_container">
    <div class="login_box">
      <div class="avatat_box">
        <img src="http://8.138.132.154:8080/stroage/laoyouzhaiyi.png" alt="图片" />
      </div>
      <el-form
        ref="ruleFormRef"
        :model="infoForm"
        status-icon
        :rules="rules"
        label-width="auto"
        class="demo-ruleForm info_form"
      >
        <el-form-item label="账号" prop="account">
          <el-input v-model="infoForm.account" type="input" />
        </el-form-item>
        <el-form-item label="密码" prop="password">
          <el-input v-model="infoForm.password" type="password" show-password />
        </el-form-item>
        <el-form-item>
          <!-- <div class="buttonStyle"> -->
          <el-button :loading="loading" type="primary" @click="submitForm()">登录</el-button>
          <!-- </div> -->
        </el-form-item>
      </el-form>
    </div>
  </div>
</template>

<script setup lang="ts" name="Login">
import { getCurrentInstance, reactive, ref } from 'vue';
import type { FormInstance, FormRules } from 'element-plus';
import { useUsersStore } from '@/store';
import { loginServe } from '@/APIManger/login/loginServe';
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
  loginServe({
    account: infoForm.account,
    password: infoForm.password
  })
    .then((res: any) => {
      globalProxy.$message({
        message: '登录成功',
        type: 'success'
      });
      userStore.setToken(res.data.token);
      userStore.setAdminName(res.data.adminName);
      router.replace('/home');
    })
    .finally(() => {
      loading.value = false;
    });
};
</script>

<style lang="scss">
.login_container {
  min-width: 300px;
  background-size: 100% 100%;
  height: calc(100vh - 20px);
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  .login_box {
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
  }
}

.avatat_box {
  height: 200px;
  width: 200px;
  border: 1px solid #eee;
  border-radius: 50%;
  padding: 10px;
  box-shadow: 0 0 10px #ddd;
  margin-bottom: 30px;
  background-color: #fff;

  img {
    width: 100%;
    height: 100%;
    border-radius: 50%;
    background-color: #eee;
  }
}
.info_form {
  width: 360px;
}
.buttonStyle {
  justify-content: center;
}
.el-form-item__content {
  justify-content: center;
}
</style>
