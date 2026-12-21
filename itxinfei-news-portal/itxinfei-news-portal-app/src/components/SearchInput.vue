<!--
  作者：心飞为你飞
  主页：https://gitee.com/itxinfei
  仓库：https://gitee.com/itxinfei/itxinfei-news
  描述：搜索输入框，对齐源项目 inputs/search.vue
  weex input → uni-app input；@return → @confirm
-->
<template>
  <view class="body" :style="bodyStyle">
    <text v-if="icon !== ''" class="icon" :style="iconStyle">{{ icon }}</text>
    <input
      class="input"
      :value="inpValue"
      :type="type"
      :placeholder="placeholder"
      :focus="autofocus"
      :confirm-type="returnType"
      autocomplete="off"
      :style="inputStyle"
      @input="onInput"
      @focus="onFocus"
      @blur="onBlur"
      @confirm="onSubmit"
      @change="onChange"
    />
    <text class="skin"> </text>
  </view>
</template>

<script setup lang="ts">
import { ref, watch, computed } from 'vue'

const props = withDefaults(
  defineProps<{
    flex?: number
    height?: number
    autofocus?: boolean
    leftWidth?: string
    icon?: string
    rightWidth?: string
    type?: string
    returnType?: string
    color?: string
    iconColor?: string
    borderWidth?: number
    backgroundColor?: string
    placeholder?: string
    value?: string
    radius?: number
  }>(),
  {
    flex: 1,
    height: 70,
    autofocus: false,
    leftWidth: '5',
    icon: '\uf044',
    rightWidth: '5',
    type: 'text',
    returnType: 'search',
    color: '',
    iconColor: '',
    borderWidth: 1,
    backgroundColor: '',
    placeholder: '请输入...',
    value: '',
    radius: 30,
  },
)

const emit = defineEmits<{
  (e: 'onBlur', value: string): void
  (e: 'onFocus'): void
  (e: 'onChange', value: string): void
  (e: 'onSubmit', value: string): void
  (e: 'onInput', value: string): void
}>()

const inpValue = ref(props.value)
watch(
  () => props.value,
  (v) => {
    inpValue.value = v
  },
)

const inputStyle = computed(() => ({
  marginLeft: props.icon === '' ? '20rpx' : '1rpx',
  height: `${props.height - 10}rpx`,
  lineHeight: `${props.height - 10}rpx`,
  fontSize: `${(props.height / 70) * 32}rpx`,
}))

const iconStyle = computed(() => ({
  color: props.iconColor || 'var(--t-3)',
  width: `${props.height - 10}rpx`,
  height: `${props.height - 10}rpx`,
  lineHeight: `${props.height - 10}rpx`,
  fontSize: `${(props.height / 70) * 32}rpx`,
}))

const bodyStyle = computed(() => ({
  borderRadius: `${props.height - props.radius}rpx`,
  marginLeft: props.leftWidth + 'rpx',
  marginRight: props.rightWidth + 'rpx',
  borderColor: props.color || 'var(--bd-2)',
  borderWidth: props.borderWidth + 'rpx',
  backgroundColor: props.backgroundColor || 'var(--bg-card)',
  flex: String(props.flex),
  height: `${props.height}rpx`,
}))

function onBlur(): void {
  // 延迟一帧再 emit，避免与点击事件抢焦点（与源项目口径一致）
  setTimeout(() => emit('onBlur', inpValue.value), 10)
}

function onFocus(): void {
  emit('onFocus')
}

function onChange(): void {
  emit('onChange', inpValue.value)
}

function onSubmit(): void {
  if (inpValue.value !== '') emit('onSubmit', inpValue.value)
}

function onInput(e: { detail: { value: string } }): void {
  inpValue.value = e.detail.value
  emit('onInput', inpValue.value)
}
</script>

<style lang="scss" scoped>
.body {
  flex-direction: row;
  justify-content: space-between;
  align-items: center;
  border-width: 1rpx;
  border-color: var(--bd-2);
  border-style: solid;
}

.icon {
  font-family: 'fontawesome';
  font-size: 28rpx;
  text-align: center;
}

.input {
  flex: 1;
  border: none;
}

.skin {
  width: 20rpx;
}
</style>
