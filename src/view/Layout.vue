<script setup lang="ts">
import router from '@/router';
import { useUsersStore } from '@/store';
import { ref } from 'vue';
import { memu } from '@/config/index';
const activeIndex = ref('1');
const userStore = useUsersStore();

const headerHandleSelect = (key: string, _keyPath: string[]) => {
  switch (key) {
    case '1-1':
      console.log('打开个人资料');

      break;
    case '1-2':
      localStorage.clear();
      userStore.resetUserInfo();
      router.replace('/');
      break;
    default:
      break;
  }
};

const handleOpen = (key: string, keyPath: string[]) => {
  console.log(key, keyPath);
};
const handleClose = (key: string, keyPath: string[]) => {
  console.log('handleClose', key, keyPath);
};
</script>

<template>
  <div class="common-layout">
    <el-container style="height: 100%">
      <el-header class="header">
        <el-menu
          :default-active="activeIndex"
          class="el-menu-demo"
          mode="horizontal"
          :ellipsis="false"
          @select="headerHandleSelect"
          background-color="#545c64"
          text-color="#fff"
          active-text-color="#fff"
        >
          <div class="heade-title-text">宅天使后台管理系统</div>
          <div class="flex-grow" />
          <el-sub-menu index="1">
            <template #title>{{ userStore.adminName }}</template>
            <el-menu-item index="1-1">个人资料</el-menu-item>
            <el-menu-item index="1-2">退出登录</el-menu-item>
          </el-sub-menu>
        </el-menu>
      </el-header>
      <el-container style="height: calc(100% - 60px)">
        <el-aside width="200px">
          <el-col :span="12" style="height: 100%">
            <el-menu
              router
              unique-opened
              active-text-color="#ffd04b"
              background-color="#545c64"
              class="el-menu-vertical-demo"
              default-active="1"
              text-color="#fff"
              @open="handleOpen"
              @close="handleClose"
              style="height: 100%"
            >
              <!-- <el-menu-item index="1" route="/home/usersystem">
                <el-icon>
                  <user />
                </el-icon>
                <span>用户系统</span></el-menu-item
              > -->
              <!-- <el-sub-menu index="2">
                <template #title>
                  <el-icon>
                    <folder />
                  </el-icon>
                  <span>团队系统</span>
                </template>
                <el-menu-item index="2-1" route="/home/teamlist">团队列表</el-menu-item>
              </el-sub-menu> -->
              <el-sub-menu :index="index + '1'" v-for="(item, index) in memu" :key="index">
                <template #title>
                  <el-icon>
                    <folder />
                  </el-icon>
                  <span>{{ item.title }}</span>
                </template>
                <el-menu-item
                  :index="index + 1 + '-' + key + 1"
                  :route="a.route"
                  v-for="(a, key) in item.child"
                  :key="key"
                  >{{ a.title }}</el-menu-item
                >
              </el-sub-menu>
              <!-- <el-sub-menu index="4">
                <template #title>
                  <el-icon>
                    <folder />
                  </el-icon>
                  <span>新闻系统</span>
                </template>
                <el-menu-item index="4-1" route="/home/newslist">新闻列表</el-menu-item>
              </el-sub-menu> -->
            </el-menu>
          </el-col>
        </el-aside>
        <el-main style="padding: 10px">
          <router-view />
        </el-main>
      </el-container>
    </el-container>
  </div>
</template>

<style lang="scss" scoped>
.common-layout {
  min-width: 1280px;
  width: 100%;
  position: absolute;
  top: 0;
  bottom: 0;
  box-sizing: border-box;

  .header {
    // padding: 0, 20px;
    background-color: #545c64;
  }

  .el-menu-demo {
    align-items: center;

    .heade-title-text {
      color: #fff;
      // margin-left: 10px;
      padding: 0;
      font-size: 24px;
    }
  }

  .el-menu-vertical-demo:not(.el-menu--collapse) {
    width: 200px;
    min-height: 400px;
  }

  .flex-grow {
    flex-grow: 1;
  }
}
</style>
