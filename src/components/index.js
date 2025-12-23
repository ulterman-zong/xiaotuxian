//把compoents中所有组件都进行全局话注册
//通过插件的方式
import XtxImageView from './ImageView/index.vue'
import XtxSku from './XtxSku/index.vue'
export const compoentPlugin = {
  install(app) {
    //app.component('组件名字'，组件配置对象)
    app.component('XtxImageView', XtxImageView)
    app.component('XtxSku', XtxSku)
  },
}
