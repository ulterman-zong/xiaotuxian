//封装分类数据业务相关代码
//封装分类数据业务相关代码
import { ref, onMounted } from 'vue'
import { useRoute, onBeforeRouteUpdate } from 'vue-router'
import { getCategoryAPI } from '@/apis/Layout'

export const useCategory = () => {
  const categoryData = ref({})
  const categoryName = ref('') // 存储对应id的name
  const route = useRoute()

  // 核心修改：让函数接收可选的id参数，优先使用传入的id
  const getCategory = async (customId) => {
    try {
      // 1. 优先用传入的customId，无则用路由的id，且统一转字符串
      const targetId = String(customId || route.params.id)
      console.log('传入接口的目标id（字符串）：', targetId)

      // 2. 调用接口
      const res = await getCategoryAPI(targetId)
      console.log('接口返回的分类数组：', res.result)

      // 3. 核心：在result数组中匹配对应id的对象
      const result = res.result || []
      const targetCategory = result.find((item) => item.id === targetId)

      if (targetCategory) {
        categoryData.value = targetCategory
        categoryName.value = targetCategory.name || '未命名分类'
        console.log('匹配到的分类：', categoryName.value)
      } else {
        console.warn(
          `未找到id=${targetId}的分类，可用分类id：`,
          result.map((item) => item.id),
        )
        categoryName.value = '默认分类'
      }
    } catch (err) {
      console.error('获取分类数据失败：', err)
      categoryName.value = '默认分类'
    }
  }

  onMounted(() => {
    getCategory() // 初始化：无传入id，用route.params.id
  })

  // 路由更新时：传入新的to.params.id（关键！）
  onBeforeRouteUpdate((to) => {
    getCategory(to.params.id) // 此时用新的id，而非旧的route.params.id
  })

  return {
    categoryData,
    categoryName,
  }
}
