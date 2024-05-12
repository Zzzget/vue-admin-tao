<script setup lang="ts">
import { computed, getCurrentInstance, onMounted, reactive, ref } from 'vue';
import type { Ref } from 'vue';
import {
  getTaskListServe,
  getTaskFrequencyTypesServe,
  updateTaskServe
} from '@/APIManger/user/userInfo';
import { FromData } from '@/type/index';
import { el } from 'element-plus/es/locale';

const { appContext }: any = getCurrentInstance();
const globalProxy = appContext.config.globalProperties;
const taskList: Ref<Array<Object>> = ref([{}]);
const frequencyTypes = ref<Array<Object>>([{}]);
const isVisible: Ref<Boolean> = ref(false);
let editForm: FromData<number> = reactive({
  task_id: 0,
  instruction: '',
  purpose: '',
  equipment: '',
  frequency_list: []
});

const getTaskList = async () => {
  try {
    const { data } = await getTaskListServe();
    console.log(data.taskList);
    taskList.value = data.taskList;
  } catch (error) {
    console.log(error);
  }
};

const getTaskFrequencyTypes = async () => {
  const res = await getTaskFrequencyTypesServe();
  // globalProxy.$message({
  //   message: '修改成功',
  //   type: 'success'
  // });
  // console.log(res.data);

  frequencyTypes.value = res.data;
  return res;
};
onMounted(() => {
  Promise.all([getTaskList(), getTaskFrequencyTypes()]).then(res => {
    console.log(res);
  });
});

const search = ref('');
const detailsClick = () => {};

const toggleIsVisible = (data?: Object) => {
  if (data) {
    for (let key in editForm) {
      editForm[key] = data[key];
    }
  }
  isVisible.value = !isVisible.value;
};

const editClick = () => {
  const { task_id, instruction, purpose, equipment, frequency_list } = editForm;
  console.log(task_id);

  updateTaskServe(task_id, instruction, purpose, frequency_list, []).then((res: any) => {
    console.log(res);
    globalProxy.$message({
      message: '修改成功',
      type: 'success'
    });
    toggleIsVisible();
  });
};
const filterTableData = computed(() =>
  taskList.value.filter(
    (item: any) => !search.value || item.name.toLowerCase().includes(search.value.toLowerCase())
  )
);
const filterFrequencyTypes = (arr: Array<number>): Array<Object> => {
  return arr && frequencyTypes.value.filter(a => arr.includes(a.id, 0));
};

const frequencyState = computed(() => {
  console.log('计算');
  return frequencyTypes.value.map((a: any) => {
    console.log(editForm.frequency_list);

    if (editForm.frequency_list?.includes(a.id)) {
      a.state = true;
    } else {
      a.state = false;
    }
    return a;
  });
});

const onChangeFrequency = (val: boolean, id: number) => {
  if (editForm.frequency_list?.includes(id, 0)) {
    console.log(editForm.frequency_list.indexOf(id));
    let a = editForm.frequency_list?.splice(editForm.frequency_list.indexOf(id), 1);
    console.log(a);
    return;
  }
  editForm.frequency_list?.push(id);
};
</script>

<template>
  <div>
    <el-input class="serach-input" v-model="search" size="small" placeholder="搜素用户名" />
    <el-table highlight-current-row :data="filterTableData" class="show-table">
      <el-table-column fixed prop="task_id" label="任务ID" width="100" />
      <el-table-column prop="name" label="任务名称" />
      <el-table-column prop="team_id" label="归属团队ID">
        <!-- <template v-slot="{ row }"> +{{ row.phone_prefix }}&nbsp;{{ row.phone }} </template> -->
      </el-table-column>
      <el-table-column prop="frequency_list" label="频率">
        <template v-slot="{ row }">
          <el-tag v-for="item in filterFrequencyTypes(row.frequency_list)" :key="item.id">
            {{ item.name }}
          </el-tag>
        </template>
      </el-table-column>
      <el-table-column fixed="right" label="操作">
        <template v-slot="{ row }">
          <el-button
            type="primary"
            size="small"
            @click="
              () => {
                toggleIsVisible(row);
              }
            "
            >修改任务</el-button
          >
        </template>
      </el-table-column>
    </el-table>

    <el-dialog v-model="isVisible" title="编辑任务信息" width="60%">
      <el-form :model="editForm">
        <el-form-item label="说明书" label-width="140px">
          <el-input v-model="editForm.instruction" autocomplete="off" />
        </el-form-item>
        <!-- <el-form-item label="Promotion name" label-width="140px">
          <el-input v-model="editForm.purpose" autocomplete="off" />
        </el-form-item> -->
        <el-form-item label="频率" label-width="140px">
          <!-- <el-select v-model="editForm.frequency_list" placeholder="Please select a zone">
            <el-option label="Zone No.1" value="shanghai" />
            <el-option label="Zone No.2" value="beijing" />
          </el-select> -->
          <el-check-tag
            v-for="(item, index) in frequencyState"
            :key="index"
            :checked="item.state"
            type="primary"
            @change="
              value => {
                onChangeFrequency(value, item.id);
              }
            "
          >
            {{ item.name }}
          </el-check-tag>
        </el-form-item>
      </el-form>
      <template #footer>
        <div class="dialog-footer">
          <el-button @click="toggleIsVisible">Cancel</el-button>
          <el-button type="primary" @click="editClick"> Confirm </el-button>
        </div>
      </template>
    </el-dialog>
  </div>
</template>

<style lang="scss" scoped>
.serach-input {
  margin-bottom: 10px;
  height: 30px;
}

.show-table {
  height: 100%;
  width: 100%;
}
</style>
