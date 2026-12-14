import { icons } from '@iconify-json/simple-icons'

// 仅将页面用到的图标打包到客户端。
export default {
  load() {
    const names = ['github', 'telegram', 'bilibili', 'wechat', 'whatsapp', 'qq']
    return Object.fromEntries(names.map(name => [name, icons.icons[name].body]))
  },
}
