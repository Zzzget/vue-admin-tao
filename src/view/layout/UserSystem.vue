<script setup lang="ts" name="usersystem">
import { computed, getCurrentInstance, onMounted, ref } from 'vue';
import { getUserInfoServe } from '@/APIManger/user/userInfo';
const { appContext }: any = getCurrentInstance();
const globalProxy = appContext.config.globalProperties;
const userList = ref([]);
// 定义角色类型对象
const roleType: any = {
  1: '雇主',
  2: '傻鸟'
};
const getUserInfo = async () => {
  const {
    data: { data }
  } = await getUserInfoServe();
  console.log(data);

  userList.value = data;
};
onMounted(() => {
  getUserInfo();
});

const search = ref('');
const deleteClick = () => {
  globalProxy.$message({
    message: '删除成功',
    type: 'success'
  });
};
const editClick = () => {
  globalProxy.$message({
    message: '打开编辑',
    type: 'success'
  });
};
const filterTableData = computed(() =>
  userList.value.filter(
    (item: any) => !search.value || item.name.toLowerCase().includes(search.value.toLowerCase())
  )
);
</script>

<template>
  <div>
    <el-input class="serach-input" v-model="search" size="small" placeholder="搜素用户名" />
    <el-table highlight-current-row :data="filterTableData" class="show-table">
      <el-table-column fixed prop="id" label="用户ID" width="100" />
      <el-table-column prop="name" label="用户名" />
      <el-table-column prop="phone" label="电话号码">
        <!-- <template v-slot="{ row }"> +{{ row.phone_prefix }}&nbsp;{{ row.phone }} </template> -->
      </el-table-column>
      <el-table-column prop="email" label="邮箱地址" />
      <el-table-column prop="role_id" label="用户权限">
        <template v-slot="{ row }">
          <el-tag>
            {{ roleType[row.role_id] }}
          </el-tag>
        </template>
      </el-table-column>
      <el-table-column fixed="right" label="操作">
        <template #default>
          <el-button type="danger" size="small" @click="deleteClick">删除</el-button>
          <el-button type="primary" size="small" @click="editClick">编辑</el-button>
        </template>
      </el-table-column>
    </el-table>
  </div>
</template>

<style lang="scss" scoped>
.serach-input {
  margin-bottom: 10px;
  height: 30px;
}

.show-table {
  height: calc(100% - 40px);
  width: 100%;
}
</style>
