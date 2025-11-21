<template>
  <el-form-item :label="labelText">
    <el-tag v-for="(a, key) in data" :key="key" closable @close="handleClose(key)">
      {{ a }}
    </el-tag>
    <el-input
      v-if="inputVisible"
      ref="InputRef"
      v-model="newValue"
      class="w-20 input"
      size="small"
      @keyup.enter="AddTo"
      @blur="AddTo"
    />
    <el-button v-else class="button-new-tag" size="small" @click="showInput">
      {{ buttonText }}
    </el-button>
  </el-form-item>
</template>

<script setup lang="ts">
import { nextTick, ref } from 'vue';

defineProps({
  data: {
    type: Array,
    required: true
  },
  buttonText: {
    type: String,
    default: '+ 添加选项'
  },
  labelText: {
    type: String,
    default: '选项：'
  }
});

const emit = defineEmits(['transferVal', 'deleteItem']);

const inputVisible = ref(false);
const newValue = ref();
const InputRef = ref();

const showInput = () => {
  inputVisible.value = true;
  nextTick(() => {
    InputRef.value.input.focus();
  });
};

const AddTo = () => {
  if (newValue.value) {
    emit('transferVal', newValue.value);
  }
  inputVisible.value = false;
  newValue.value = '';
};

const handleClose = (key: number) => {
  emit('deleteItem', key);
};
</script>

<script lang="ts">
export default {
  name: 'TagBox'
};
</script>

<style>
.input {
  width: 200px;
}
</style>
