//封装所有和用户相关的接口函数
import request from '@/utils/http'

export const LoginAPI = ({ account, password }) => request.post('/login', { account, password })

//猜你喜欢接口封装
export const getLikeListAPI = ({ limit = 4 }) => {
  return request({
    url: '/goods/relevant',
    params: {
      limit,
    },
  })
}
