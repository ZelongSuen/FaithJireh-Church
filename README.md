# Faith Jireh Digital Sanctuary (全中文)

该项目为 Faith Jireh Christian Church 打造的 Next.js「数字圣殿」站点原型，包含：

- 第一层：教会身份区（中心标题）+ 底部玻璃拟态使命宣言与实时数字时钟
- 第二层：可点击展开的核心纪事时间轴（Framer Motion 弹簧动画）
- 第三层：生命足迹地图（Leaflet + OpenStreetMap 浅灰风格底图 + 发光脉冲点）
- 视觉风格：暖白色基底 + 大面积玻璃拟态 + 彩绘玻璃质感按钮

## 本地运行

先确保本机已安装 Node.js（建议 LTS 18+ 或 20+），然后在项目目录执行：

```bash
npm install
npm run dev
```

浏览器打开：

- `http://localhost:3000`

## 占位图替换

当前时间轴图片使用占位路径：

- `/placeholders/chronicle-1.svg`
- `/placeholders/chronicle-2.svg`
- `/placeholders/chronicle-3.svg`
- `/placeholders/chronicle-4.svg`

你可以把自己的图片放到 `public/placeholders/` 后按同名替换，或直接修改 `app/page.js` 中的 `chronicles` 数据路径。

