<script setup lang="ts">
import { ref } from 'vue';
const activeIndex = ref('1');
const handleSelect = (key: string, keyPath: string[]) => {
  console.log(key, keyPath);
};

const isCollapse = ref<boolean>(false);
const openMenu = (newCollapse: boolean) => {
  console.log(newCollapse);

  isCollapse.value = newCollapse;
};
const handleOpen = (key: string, keyPath: string[]) => {
  console.log(key, keyPath);
};
const handleClose = (key: string, keyPath: string[]) => {
  console.log(key, keyPath);
};

const logout = () => {
  console.log('logout');
};
</script>

<template>
  <div class="common-layout">
    <el-container>
      <el-header>
        <el-menu
          :default-active="activeIndex"
          class="el-menu-demo"
          mode="horizontal"
          :ellipsis="false"
          @select="handleSelect"
          background-color="#545c64"
          text-color="#fff"
          active-text-color="#fff"
        >
          <div class="heade-title-text">宅天使后台管理系统</div>
          <div class="flex-grow" />
          <el-sub-menu index="1">
            <template #title>我的</template>
            <el-menu-item index="1-1">个人资料</el-menu-item>
            <el-menu-item index="1-2" @click="logout">退出登录</el-menu-item>
          </el-sub-menu>
        </el-menu>
      </el-header>
      <el-container>
        <el-aside width="200px">
          <el-radio-group v-model="isCollapse" style="margin-bottom: 20px">
            <el-radio-button :value="false" @click="openMenu(false)">expand</el-radio-button>
            <el-radio-button :value="true" @click="openMenu(true)">collapse</el-radio-button>
          </el-radio-group>
          <el-menu
            default-active="1"
            class="el-menu-vertical-demo"
            :collapse="isCollapse"
            @open="handleOpen"
            @close="handleClose"
          >
            <el-sub-menu index="1">
              <template #title>
                <el-icon>
                  <location />
                </el-icon>
                <span>Navigator One</span>
              </template>
              <el-menu-item-group>
                <el-menu-item index="1-1">item one</el-menu-item>
                <el-menu-item index="1-2">item two</el-menu-item>
              </el-menu-item-group>
            </el-sub-menu>
          </el-menu>
        </el-aside>
        <el-main style="background-color: pink">
          <div>内容</div>
        </el-main>
      </el-container>
    </el-container>
  </div>
</template>

<style lang="scss" scoped>
.common-layout {
  width: 100%;
  // height: ;
  background-color: aquamarine;

  .el-menu-demo {
    align-items: center;

    .heade-title-text {
      color: #fff;
      margin-left: 10px;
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
