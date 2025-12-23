import request from '@/utils/http'

//获取banner
export const getBannerAPI = ({ distributionSite = '1' } = {}) =>
  //默认为1，商品为2
  request.get('/home/banner', { params: { distributionSite } })

//获取新鲜好物
export const findNewAPI = () => request.get('/home/new')

//获取人气推荐
export const getHotAPI = () => request.get('home/hot')

//获取产品列表
export const getGoodAPI = () => request.get('/home/goods')
