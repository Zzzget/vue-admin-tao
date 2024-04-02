<template>
  <div>
    <!-- <el-input class="serach-input" v-model="search" size="small" placeholder="搜素用户名" /> -->
    <el-table highlight-current-row :data="QnrList" class="show-table">
      <el-table-column fixed prop="id" label="题目ID" width="100" />
      <el-table-column prop="problem" label="题目" />
      <el-table-column prop="father_id" label="父题目ID">
        <!-- <template v-slot="{ row }"> +{{ row.phone_prefix }}&nbsp;{{ row.phone }} </template> -->
      </el-table-column>
      <el-table-column prop="frequency_list" label="选项">
        <template v-slot="{ row }">
          <el-tag v-for="(item, index) in row.option" :key="index">
            {{ item }}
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
            >修改题目</el-button
          >
          <el-button type="danger" size="small" @click="deleteClick(row.id)">删除题目</el-button>
        </template>
      </el-table-column>
    </el-table>

    <el-dialog v-model="isVisible" title="编辑任务信息" width="60%">
      <el-form :model="editForm">
        <el-form-item label="题目" label-width="140px">
          <el-input v-model="editForm.problem" autocomplete="off" />
        </el-form-item>
        <!-- <el-form-item label="Promotion name" label-width="140px">
          <el-input v-model="editForm.purpose" autocomplete="off" />
        </el-form-item> -->
        <el-form-item label="选项" label-width="140px">
          <!-- <el-select v-model="editForm.frequency_list" placeholder="Please select a zone">
            <el-option label="Zone No.1" value="shanghai" />
            <el-option label="Zone No.2" value="beijing" />
          </el-select> -->
          <el-tag
            v-for="(item, index) in editForm.option"
            :key="index"
            closable
            @close="handleClose(index)"
          >
            {{ item }}
          </el-tag>
          <el-input
            v-if="inputVisible"
            ref="InputRef"
            v-model="newOption"
            class="w-20"
            size="small"
            @keyup.enter="addOption"
            @blur="addOption"
          />
          <el-button v-else class="button-new-tag" size="small" @click="showInput">
            + 添加选项
          </el-button>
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

<script setup lang="ts" name="newslist">
import { getCurrentInstance, nextTick, onMounted, reactive, ref } from 'vue';
import { getQnrListServe, deleteQnrServe } from '@/APIManger/qnr';
import { FromData } from '@/type';

const QnrList = ref([]);
const isVisible = ref(false);
const inputVisible = ref(false);
const newOption = ref('');
const InputRef = ref();
const { appContext }: any = getCurrentInstance();
const globalProxy = appContext.config.globalProperties;

const editForm: FromData<any> = reactive({
  id: 0,
  problem: '',
  option: [],
  father_id: []
});

onMounted(() => {
  getQnrList();
});

const toggleIsVisible = (data?: Object) => {
  console.log(data);

  if (data) {
    for (let key in editForm) {
      editForm[key] = data[key];
    }
  }
  isVisible.value = !isVisible.value;
};

const getQnrList = async () => {
  const res = await getQnrListServe();
  QnrList.value = res.data.data;
};

const handleClose = (key: number) => {
  console.log(key);
  editForm.option?.splice(key, 1);
};
const editClick = () => {};
const addOption = () => {
  if (newOption.value) {
    editForm.option?.push(newOption.value);
  }
  inputVisible.value = false;
  newOption.value = '';
};
const showInput = () => {
  inputVisible.value = true;
  nextTick(() => {
    InputRef.value.input.focus();
  });
};
const deleteClick = (id: number) => {
  console.log(id);

  deleteQnrServe(id).then((res: any) => {
    if (res.status === 200) {
      QnrList.value.splice(QnrList.value.findIndex(item => item.id === id));
      console.log('删除成功');
      globalProxy.$message({
        message: '删除成功',
        type: 'success'
      });
    }
  });
};
</script>

<style lang="scss">
.w-20 {
  width: 50px;
}
</style>
