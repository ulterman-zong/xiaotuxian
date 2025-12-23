import request from '@/utils/http'

export const getDetail = (id) => request.get('/goods', { params: { id } })

//热门商品详情
export const getHotGoodsAPI = ({ id, type, limit = 3 }) =>
  request.get('/goods/hot', { params: { id, type, limit } })
