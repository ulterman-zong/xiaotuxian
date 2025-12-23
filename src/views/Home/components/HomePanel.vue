<script setup>
import { defineProps } from 'vue'
//定义defineProps内容是所需的标题和副标题
//在内容中是用来defineProps中的数据的地方，在使用当前组件时可以直接传参如title=""
defineProps({
  //主标题
  title: {
    type: String,
  },
  //副标题
  subTitle: {
    type: String,
  },
})
</script>

<template>
  <div class="home-panel">
    <div class="container">
      <div class="head">
        <!-- 主标题和副标题 -->
        <h3>
          {{ title }}<small>{{ subTitle }}</small>
        </h3>
      </div>
      <!-- 主体内容区域 -->
      <!-- 用插槽在组件使用的地方可以实现内容替换方便自定义 -->
      <slot />
    </div>
  </div>
</template>

<style scoped lang="scss">
.home-panel {
  background-color: #fff;

  .head {
    padding: 40px 0;
    display: flex;
    align-items: flex-end;

    h3 {
      flex: 1;
      font-size: 32px;
      font-weight: normal;
      margin-left: 6px;
      height: 35px;
      line-height: 35px;

      small {
        font-size: 16px;
        color: #999;
        margin-left: 20px;
      }
    }
  }
}
</style>
