//封装购物车模块

import { defineStore } from 'pinia'
import { computed, ref } from 'vue'
import { useUserStore } from './userStore'
import { insertCartAPI, findNewCartListAPI, delCartAPI } from '@/apis/cart'

export const useCartStore = defineStore(
  'cart',
  () => {
    const userStore = useUserStore()
    //获取最新购物车列表
    const upDateNewList = async () => {
      const res = await findNewCartListAPI()
      cartList.value = res.result
    }
    const isLogin = computed(() => {
      // 1. 多层可选链避免空值访问
      // 2. 显式判断 token 存在且非空字符串
      // 3. 强制返回布尔值，语义明确
      return !!userStore.userInfo?.token && userStore.userInfo.token.trim() !== ''
    })
    //1.定义state-cartList
    const cartList = ref([])
    //2.定义action -addCart
    const addCart = async (goods) => {
      if (isLogin.value) {
        const { skuId, count } = goods
        console.log(skuId, count)

        //登陆之后的加入购物车逻辑
        //首先加入购物车列表
        await insertCartAPI({ skuId, count })
        //然后获取最新购物车列表
        upDateNewList()
      } else {
        //添加购物车操作
        //以添加过 count+1
        //没有添加过 直接push
        const item = cartList.value.find((item) => goods.skuId === item.skuId)
        if (item) {
          //找到了
          item.value++
        } else {
          cartList.value.push(goods)
        }
      }
    }
    //删除购物车
    const delCart = async (skuId) => {
      console.log('删除的skuId值：', skuId)
      console.log('删除的skuId类型：', typeof skuId)

      if (isLogin.value) {
        await delCartAPI([skuId.skuId])
        //然后获取最新购物车列表
        upDateNewList()
      } else {
        const idx = cartList.value.findIndex((item) => skuId === item.skuId)
        cartList.value.splice(idx, 1)
      }
    }

    //清除购物车
    const clearCart = () => {
      cartList.value = []
    }

    //单选功能
    const singleCheck = (skuId, selected) => {
      //通过skuId找到需要修改的哪一项，然后把它的selected修改为传过来的selected
      const item = cartList.value.find((item) => item.skuId === skuId)
      item.selected = selected
    }

    //全选功能
    const allCheck = (selected) => {
      //把cartList中的每一项的selected都设置为当前全选框状态
      cartList.value.forEach((item) => (item.selected = selected))
    }

    //计算属性
    //1.总的数量
    const allCount = computed(() => cartList.value.reduce((a, c) => a + c.count, 0))
    //2.总价
    const allPrice = computed(() => cartList.value.reduce((a, c) => a + c.count * c.price, 0))

    //3.已选择数量
    const selectedCount = computed(() =>
      cartList.value.filter((item) => item.selected).reduce((a, c) => a + c.count, 0),
    )
    //4.已选择商品价钱合计
    const selectedPrice = computed(() =>
      cartList.value.filter((item) => item.selected).reduce((a, c) => a + c.count * c.price, 0),
    )
    //是否全选
    const isAll = computed(() => cartList.value.every((item) => item.selected))

    return {
      cartList,
      allCount,
      allPrice,
      isAll,
      selectedCount,
      selectedPrice,
      upDateNewList,
      clearCart,
      allCheck,
      singleCheck,
      addCart,
      delCart,
    }
  },
  {
    persist: true,
  },
)
