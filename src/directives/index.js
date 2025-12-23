// 定义懒加载插件
import { useIntersectionObserver } from '@vueuse/core'
//定义懒加载插件

export const lazyPlugin = {
  install(app) {
    //懒加载指令逻辑
    //定义全局指令
    app.directive('img-lazy', {
      mounted(el, binding) {
        //el标识指令绑定的元素,在img-lazy中指的是img
        //binding是指令对象，bind.value指令等于号后面绑定的表达式的值这里是指图片url
        // useIntersectionObserver函数用于检测是否进入视口区域
        const { stop } = useIntersectionObserver(el, ([{ isIntersecting }]) => {
          //监听的是el就传入el
          console.log(isIntersecting)
          if (isIntersecting) {
            //进入视口区域
            el.src = binding.value
            //关闭监听避免浪费
            stop()
          }
        })
      },
    })
  },
}
