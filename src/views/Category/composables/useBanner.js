//封装轮播图相关代码
import { ref, onMounted } from 'vue'
import { getBannerAPI } from '@/apis/home'
export const useBanner = () => {
  const bannerList = ref([])
  const getBanner = async () => {
    const res = await getBannerAPI({ distributionSite: '2' })
    console.log(res)
    bannerList.value = res.result
  }

  onMounted(() => {
    getBanner()
  })
  return {
    //通过解构拿到数据
    bannerList,
  }
}
