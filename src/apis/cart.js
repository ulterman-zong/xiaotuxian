import request from '@/utils/http'

//加入购物车
export const insertCartAPI = ({ skuId, count }) => request.post('/member/cart', { skuId, count })

//获取最新购物车列表
export const findNewCartListAPI = () => request.get('/member/cart')
// 删除购物车
export const delCartAPI = (ids) => {
  return request({
    url: '/member/cart',
    method: 'DELETE',
    data: {
      ids,
    },
  })
}

//合并购物车
export const mergeCartAPI = (data) => request.post('/member/cart/merge', data)
