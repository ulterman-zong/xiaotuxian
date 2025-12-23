<script setup>
import { useCategory } from './composables/useCategory'
import { useBanner } from './composables/useBanner'
import GoodsItem from '@/views/Home/components/GoodsItem.vue'
// 获取数据
const { categoryData, categoryName } = useCategory()
//获取banner
const { bannerList } = useBanner()
</script>

<template>
  <div class="top-category">
    <div class="container m-top-20">
      <!-- 面包屑 -->
      <div class="bread-container">
        <el-breadcrumb separator=">">
          <el-breadcrumb-item :to="{ path: '/' }">首页</el-breadcrumb-item>
          <el-breadcrumb-item>{{ categoryName }}</el-breadcrumb-item>
        </el-breadcrumb>
      </div>
      <!-- 轮播图 -->
      <div class="banner-wrapper">
        <div class="home-banner">
          <el-carousel
            height="100%"
            direction="horizontal"
            indicator-position="bottom"
            arrow="hover"
            :key="bannerList.length"
          >
            <el-carousel-item v-for="item in bannerList" :key="item.id">
              <img :src="item.imgUrl" alt="" class="banner-img" />
            </el-carousel-item>
          </el-carousel>
        </div>
      </div>
      <div class="sub-list">
        <h3>全部分类</h3>
        <ul>
          <li v-for="i in categoryData.children" :key="i.id">
            <RouterLink :to="`/category/sub/${i.id}`">
              <img :src="i.picture" />
              <p>{{ i.name }}</p>
            </RouterLink>
          </li>
        </ul>
      </div>
      <div class="ref-goods" v-for="item in categoryData.children" :key="item.id">
        <div class="head">
          <h3>- {{ item.name }}-</h3>
        </div>
        <div class="body">
          <GoodsItem v-for="good in categoryData.goods.slice(0, 5)" :goods="good" :key="good.id" />
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped lang="scss">
.top-category {
  /* 你原有的.top-category样式保持不变 */
  h3 {
    font-size: 28px;
    color: #666;
    font-weight: normal;
    text-align: center;
    line-height: 100px;
  }
  .sub-list {
    margin-top: 20px;
    background-color: #fff;
    ul {
      display: flex;
      padding: 0 32px;
      flex-wrap: wrap;
      li {
        width: 168px;
        height: 160px;
        a {
          text-align: center;
          display: block;
          font-size: 16px;
          img {
            width: 100px;
            height: 100px;
          }
          p {
            line-height: 40px;
          }
          &:hover {
            color: $xtxColor;
          }
        }
      }
    }
  }
  .ref-goods {
    background-color: #fff;
    margin-top: 20px;
    position: relative;
    .head {
      .xtx-more {
        position: absolute;
        top: 20px;
        right: 20px;
      }
      .tag {
        text-align: center;
        color: #999;
        font-size: 20px;
        position: relative;
        top: -20px;
      }
    }
    .body {
      display: flex;
      justify-content: space-around;
      padding: 0 40px 30px;
    }
  }
  .bread-container {
    padding: 25px 0;
  }
}

/* 轮播图容器：保持文档流占位 + 固定高度 */
.banner-wrapper {
  width: 100%;
  height: 500px; /* 固定高度，占据文档流空间 */
  margin: 0;
  padding: 0;
  overflow: hidden;
}

/* 轮播图主体：新增相对定位（作为轮播项的定位上下文） */
.home-banner {
  width: 100%;
  height: 100%;
  overflow: hidden;
  position: relative !important; /* 关键：让轮播项的绝对定位相对于自己 */
}

/* 轮播组件容器：新增相对定位 */
.home-banner :deep(.el-carousel) {
  width: 100% !important;
  height: 100% !important;
  position: relative !important; /* 确保Carousel内部容器的定位上下文 */
}

/* 轮播内部容器：新增相对定位 */
.home-banner :deep(.el-carousel__container) {
  width: 100% !important;
  height: 100% !important;
  position: relative !important; /* 核心：轮播项的直接定位父级 */
}

/* 轮播项：新增绝对定位，让所有图片叠加在同一区域 */
.home-banner :deep(.el-carousel__item) {
  width: 100% !important;
  height: 100% !important;
  position: absolute !important; /* 让轮播项脱离文档流，叠加在一起 */
  left: 0 !important;
  top: 0 !important;
}

/* 轮播指示器样式：保持原有 */
.home-banner :deep(.el-carousel__indicators) {
  position: absolute !important;
  bottom: 20px !important;
  left: 50% !important;
  transform: translateX(-50%) !important;
  z-index: 101 !important;
  display: flex !important;
  gap: 8px !important;
  margin: 0 !important;
}

/* 轮播箭头样式：保持原有 */
.home-banner :deep(.el-carousel__arrow) {
  position: absolute !important;
  top: 50% !important;
  transform: translateY(-50%) !important;
  z-index: 100 !important;
  width: 40px !important;
  height: 40px !important;
  font-size: 18px !important;
  background: rgba(0, 0, 0, 0.3) !important;
  border-radius: 50% !important;
  margin: 0 !important;
}
.home-banner :deep(.el-carousel__arrow--left) {
  left: 20px !important;
}
.home-banner :deep(.el-carousel__arrow--right) {
  right: 20px !important;
}

/* 轮播图片样式：保持原有 */
.banner-img {
  width: 100% !important;
  height: 100% !important;
  object-fit: cover !important;
  display: block !important;
  margin: 0 !important;
  padding: 0 !important;
}
</style>
