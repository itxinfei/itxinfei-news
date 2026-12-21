<!--
  作者：心飞为你飞
  主页：https://gitee.com/itxinfei
  仓库：https://gitee.com/itxinfei/itxinfei-news
  描述：图片上传组件（选择文件 → 调上传接口 → 通知父组件图片地址）
-->
<template>
  <div class="upload-pic">
    <el-form label-width="100px">
      <img :src="uploadImgUrl" class="upload-pic-show" alt="预览图" />
      <el-form-item label="用户图片" prop="logo">
        <el-upload :auto-upload="false" :show-file-list="false" :on-change="handleFileChange">
          <el-button size="small" type="primary">点击选择图片</el-button>
        </el-upload>
      </el-form-item>
      <el-form-item>
        <el-button size="small" type="primary" @click="fnUpload">开始上传</el-button>
      </el-form-item>
    </el-form>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { ElMessage } from 'element-plus'
import type { UploadFile } from 'element-plus'
import { uploadImg } from '@/api/publish'
import picBg from '@/assets/pic_bg.png'

const props = defineProps<{
  /** 上传成功后的回调，参数为图片地址 */
  imgChange?: (url: string) => void
}>()

const uploadImgUrl = ref(picBg)
let selectedFile: File | null = null

/** 选择文件后暂存，点「开始上传」再提交 */
function handleFileChange(uploadFile: UploadFile): void {
  selectedFile = (uploadFile.raw as File) ?? null
}

/** 上传图片 */
async function fnUpload(): Promise<void> {
  if (selectedFile) {
    const fd = new FormData()
    fd.append('file', selectedFile, selectedFile.name)
    const result = await uploadImg(fd)
    ElMessage({ message: '上传成功', type: 'success' })
    uploadImgUrl.value = result.data?.url ?? uploadImgUrl.value
    // 调用上层方法，通知数据变化
    props.imgChange?.(result.data?.url ?? '')
  } else {
    ElMessage({ message: '请选择一张图片', type: 'warning' })
  }
}
</script>

<style lang="scss" scoped>
.upload-pic-show {
  display: block;
  width: 240px;
  height: 180px;
  margin: var(--space-4) auto var(--space-2);
  object-fit: contain;
}
</style>
