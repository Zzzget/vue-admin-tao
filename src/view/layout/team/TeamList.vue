<script setup lang="ts" name="teamlist">
import { onMounted, ref } from 'vue';
// import { ArrowRight } from '@element-plus/icons-vue';
import { getTeamListServe } from '@/APIManger/team';

const teamList = ref([]);

onMounted(() => {
  getTeamList();
});

const getTeamList = async () => {
  const { data } = await getTeamListServe({
    limit: 10,
    page: 1
  });
  teamList.value = data.data;
  console.log(data.data);
};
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
        <el-button type="primary" size="small" @click="() => {}">修改题目</el-button>
        <el-button type="danger" size="small" @click="() => {}">删除题目</el-button>
      </template>
    </el-table-column>
  </el-table>
</template>



<style lang="scss" scoped></style>