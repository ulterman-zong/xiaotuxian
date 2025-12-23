import request from '@/utils/http'

//获取详情接口
export const getCheckInfoAPI = () => request.get('/member/order/pre')

//创建订单
export const createOrderAPI = (data) => request.post('/member/order', data)
