<template>
  <div style="height: auto">
    <div class="globalViewStyle">
      <div class="globalTextStyle">新闻标题</div>
      <el-input v-model="newsTitle" placeholder="请输入新闻标题" />
    </div>
    <div class="globalViewStyle">
      <div class="globalTextStyle">新闻图片</div>
      <el-upload
        ref="upload"
        drag
        action="#"
        class="upload-box"
        v-model:file-list="fileList"
        list-type="picture-card"
        :on-preview="handlePictureCardPreview"
        :on-remove="handleRemove"
        :on-exceed="handleExceed"
        :auto-upload="false"
      >
        <el-icon class="el-icon--upload"><upload-filled /></el-icon>
        <div class="el-upload__text">
        将文件拖到此处或<br /><em>单击上载</em>
      </div>
      </el-upload>
      <el-dialog v-model="dialogVisible">
        <img w-full :src="dialogImageUrl" alt="Preview Image" />
      </el-dialog>
    </div>
    <div class="globalViewStyle">
      <div class="globalTextStyle">新闻内容</div>
      <el-input
        v-model="newsContent"
        :autosize="{ minRows: 15, maxRows: 15 }"
        style="display: flex; flex: 1"
        type="textarea"
        placeholder="请输入新闻内容"
      />
    </div>
  </div>
  <el-button type="primary" @click="addNewsClick">添加</el-button>
</template>

<script setup lang="ts" name="newslist">
import { ref } from 'vue';
import { ElMessage, genFileId } from 'element-plus';
import type { UploadInstance, UploadRawFile, UploadProps, UploadUserFile } from 'element-plus';
import { addNewsServe } from '@/APIManger/news';

const newsTitle = ref('');
const newsContent = ref('');
const fileList = ref<UploadUserFile[]>([]);

const dialogImageUrl = ref('');
const dialogVisible = ref(false);

const handleRemove: UploadProps['onRemove'] = (uploadFile, uploadFiles) => {
  console.log(uploadFile, uploadFiles);
};

const handlePictureCardPreview: UploadProps['onPreview'] = uploadFile => {
  dialogImageUrl.value = uploadFile.url!;
  dialogVisible.value = true;
};
const upload = ref<UploadInstance>();

const handleExceed: UploadProps['onExceed'] = files => {
  upload.value!.clearFiles();
  const file = files[0] as UploadRawFile;
  file.uid = genFileId();
  upload.value!.handleStart(file);
};

const addNewsClick = async () => {
  const sumbitData = new FormData();
  fileList.value.forEach((_item: any, index: number) => {
    sumbitData.append('show_img', fileList.value[index].raw);
  });

  sumbitData.append('home_recommend', '2');
  sumbitData.append('home_banner', '2');
  sumbitData.append('title', newsTitle.value);
  sumbitData.append('content', newsContent.value);
  await addNewsServe(sumbitData);
  ElMessage.success('添加成功');
  resetInfo();
};

const resetInfo = () => {
  newsTitle.value = '';
  newsContent.value = '';
  fileList.value = [];
};
</script>

<style lang="scss" >
.globalViewStyle {
  margin-bottom: 10px;
}

.globalTextStyle {
  margin-bottom: 10px;
}

.upload-box {
  width: 200px;
  height: 200px;

  .el-upload-list,
  .el-upload,
  .el-upload-dragger {
    width: 100%;
    height: 100%;
  }
}
</style>
