<template>
  <div>
    <h3 class="title">编辑问卷题目</h3>
    <el-form
      :model="newQnrList[index]"
      v-for="(item, index) in newQnrList"
      :key="index"
      label-width="auto"
      class="form-Box"
    >
      <el-form-item label="题目：">
        <el-input v-model="item.problem" style="width: 220px" size="large" placeholder="题目" />
      </el-form-item>
      <TagBox
        :data="item.option"
        @transferVal="
          val => {
            addOption(val, index, 'option');
          }
        "
        @deleteItem="
          key => {
            handleClose(key, index, 'option');
          }
        "
      />

      <!-- <TagBox
        :data="item.father_id"
        @transferVal="
          val => {
            addOption(val, index, 'father_id');
          }
        "
        @deleteItem="
          key => {
            handleClose(key, index, 'father_id');
          }
        "
      /> -->
    </el-form>

    <div class="addBtn">
      <el-button round="true" @click="addNewQnr">+ 增加一条</el-button>
    </div>

    <div class="dialog-footer">
      <el-button @click="reset">重置</el-button>
      <el-button type="primary" @click="addQNR"> 提交 </el-button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { FromData } from '@/type';
import { getCurrentInstance, nextTick, reactive, ref } from 'vue';
import { addQnrServe } from '@/APIManger/qnr/index';

const { appContext }: any = getCurrentInstance();
const globalProxy = appContext.config.globalProperties;

const newQnrList: Array<FromData<any>> = reactive([
  {
    option: [],
    problem: '',
    father_id: []
  }
]);

const addNewQnr = () => {
  newQnrList.push({
    option: [],
    problem: '',
    father_id: []
  });
};

const handleClose = (key: number, index: number, Attr: string) => {
  console.log(key);

  newQnrList[index][Attr]?.splice(key, 1);
};

const addOption = (value: string, key: number, Attr: string) => {
  console.log(value);
  newQnrList[key][Attr]?.push(value);
};

const addQNR = () => {
  const prmArr = newQnrList.map(item => {
    return addQnrServe(
      item.problem as string,
      item.option as Array<string>,
      item.father_id as Array<string>
    );
  });
  Promise.all(prmArr).then(res => {
    if (res.every(item => item.status === 200)) {
      globalProxy.$message({
        message: '添加成功',
        type: 'success'
      });
    }
  });
};
const reset = () => {};
</script>

<style lang="scss" scoped>
.form-Box {
  width: 800px;
  display: flex;
  justify-content: space-between;
  margin-bottom: 20px;
}
.addBtn {
  display: flex;
  justify-content: center;
  // height: 100px;
  margin-top: 20px;
  .el-button {
    border: solid 1px #ccc;
    // border-radius: 10px;
  }
}
.dialog-footer {
  width: 100%;
  display: flex;
  justify-content: flex-end;
  padding: 14px;
}
</style>
