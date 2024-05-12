<script setup lang="ts" name="teamlist">
import { onMounted, ref } from 'vue';
// import { ArrowRight } from '@element-plus/icons-vue';
import { deleteTeamMemberServe, getTeamListServe } from '@/APIManger/team';

// 团队列表
const teamList = ref([]);
// 是否打开弹窗
const dialogVisible = ref(false)
// 当前选中的团队ID
const currentTeamID = ref<number | null>(null)
// 成员列表
const memberData = ref([])

onMounted(() => {
  getTeamList();
});
// 获取团队列表
const getTeamList = async () => {
  const { data } = await getTeamListServe({
    limit: 10,
    page: 1
  });
  teamList.value = data.data;
};
// 查看成员
const lookTeamView = (row: any) => {
  memberData.value = row.members_list
  dialogVisible.value = true
  currentTeamID.value = row.team_id
}
// 获取用户名称
const formattedName = (row: any) => {
  return row.first_name + ' ' + row.last_name;
};
// 查看成员详情
const viewTeamMember = (item: any) => {
  console.log(item);
}
// 删除成员
const deleteTeamMember = async (memberID: number) => {
  if (currentTeamID.value?.toString()) {
    await deleteTeamMemberServe({
      usur_id: memberID,
      team_id: currentTeamID.value
    })
  }
}
// 关闭弹窗的事件
const closeDialogEvent = () => {
  currentTeamID.value = null
}
</script>

<template>
  <!-- <el-breadcrumb :separator-icon="ArrowRight">
    <el-breadcrumb-item>团队系统</el-breadcrumb-item>
    <el-breadcrumb-item>团队列表</el-breadcrumb-item>
  </el-breadcrumb> -->
  <el-table highlight-current-row :data="teamList" class="show-table">
    <el-table-column fixed prop="team_id" label="团队ID" width="100" />
    <el-table-column prop="first_name" label="被照顾者名称">
      <template v-slot="{ row }">
        {{ `${row.first_name}+${row.last_name}` }}
      </template>
    </el-table-column>
    <el-table-column prop="code" label="团队码">
      <template v-slot="{ row }">
        <el-tag>
          {{ row.code }}
        </el-tag>
      </template>
    </el-table-column>
    <el-table-column fixed="right" label="操作">
      <template v-slot="{ row }">
        <el-button type="primary" size="small" @click="lookTeamView(row)">查看成员</el-button>
      </template>
    </el-table-column>
  </el-table>
  <el-dialog v-model="dialogVisible" :closed="closeDialogEvent" title="团队成员" width="800">
    <el-table :data="memberData">
      <el-table-column property="user_id" label="用户ID" />
      <el-table-column property="role_id" label="用户权限" />
      <el-table-column label="用户名称">
        <template v-slot="{ row }">
          <text>{{ formattedName(row) }}</text>
        </template>
      </el-table-column>
      <el-table-column fixed="right" label="操作" min-width="200">
        <template v-slot="{ row }">
          <el-button type="primary" size="small" @click="viewTeamMember(row)">成员详情</el-button>
          <el-button type="danger" size="small" @click="deleteTeamMember(row.user_id)">删除成员</el-button>
        </template>
      </el-table-column>
    </el-table>
  </el-dialog>
</template>



<style lang="scss" scoped></style>