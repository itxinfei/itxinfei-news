<template>
  <div class="upload-pic">
    <el-form label-width="100px">
      <img :src="uploadImgUrl" class="upload-pic-show" alt="预览" />
      <el-form-item label="用户图片" prop="logo">
        <el-upload ref="uploadRef" action="" :auto-upload="false" :limit="1" :on-change="onFileChange">
          <el-button size="small" type="primary">点击选择图片</el-button>
        </el-upload>
      </el-form-item>
      <el-form-item>
        <el-button type="primary" size="small" @click="fnUpload">开始上传</el-button>
      </el-form-item>
    </el-form>
  </div>
</template>

<script setup lang="ts">
/**
 * 作者：心飞为你飞
 * 主页：https://gitee.com/itxinfei
 * 仓库：https://gitee.com/itxinfei/itxinfei-news
 * 描述：图片上传组件，上传成功后通知父组件
 */
import { ref } from 'vue'
import { ElMessage, type UploadInstance } from 'element-plus'
import { uploadImg } from '@/api/publish'
import picBg from '@/assets/pic_bg.png'

const emit = defineEmits<{
  imgChange: [url: string]
}>()

const uploadRef = ref<UploadInstance>()
const uploadImgUrl = ref<string>(picBg)

function onFileChange(): void {
  // 选择文件后预览，实际上传在 fnUpload
}

async function fnUpload(): Promise<void> {
  const inst = uploadRef.value as unknown as { input?: HTMLInputElement } | undefined
  const files = inst?.input?.files
  if (files && files.length) {
    const fd = new FormData()
    fd.append('file', files[0], files[0].name)
    const result = await uploadImg(fd)
    ElMessage({ message: '上传成功', type: 'success' })
    uploadImgUrl.value = (result.url as string) || uploadImgUrl.value
    emit('imgChange', (result.url as string) || '')
  } else {
    ElMessage({ message: '请选择一张图片', type: 'warning' })
  }
}
</script>

<style scoped>
.upload-pic-show {
  display: block;
  width: 240px;
  height: 180px;
  margin: var(--space-3) auto var(--space-2);
  object-fit: contain;
}
</style>
