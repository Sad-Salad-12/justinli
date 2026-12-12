# Justin Li · AI PM / 解决方案 / FDE

[中文首页](https://sad-salad-12.github.io/justinli/?lang=zh) · [English](https://sad-salad-12.github.io/justinli/?lang=en)

首屏默认播放 25 秒静音混剪，依次展示飞书销售助手、InternFinder、广告投放看板、广告周报和 Verba。点击笔记本屏幕可放大播放。开启系统「减少动态效果」后默认暂停。

## 本地预览

使用 Node.js 22.13 或更高版本，在仓库根目录运行以下命令。

```sh
npm ci
npm run dev
```

打开 [新版作品集](http://localhost:3000/justinli/portfolio.html)。开发服务器的 [Next.js 页面](http://localhost:3000/justinli/) 仍然可用。

## 构建和发布

GitHub Pages 在 main 分支更新后执行 `npm test`，保留 Next.js 的构建和测试。测试通过后，工作流把 `out/portfolio.html` 设为发布包的首页并检查媒体和演示入口。本地也可以按相同步骤预览发布包。

```sh
npm test
cp out/portfolio.html out/index.html
python3 -m http.server 41764 --directory out
```

首页入口在 `public/portfolio.html`。首屏和播放器由 `public/river.js`、`public/river.css` 控制，项目详情和语言切换由 `public/site.js` 控制。飞书销售助手界面在 `public/sales.html`，生成回答需要联网。Verba 的交互示例和证据摘录位于 `public/verba/`。

## 广告投放交互作品

新版首页的第三个精选项目嵌入 `public/works/ad-performance-demo/`。演示使用1092条匿名模拟记录，随 GitHub Pages 发布，无需飞书登录或本地服务器；不连接真实广告账户。支持国家与渠道筛选、日期比较、产品联动、排序、CSV导出和鼠标拖动 / 原生滚动。

页面语言通过 `?lang=en` / `?lang=zh` 传入。国家与投放类型由作品说明下的两组按钮控制。看板内移除标题栏、侧栏、面包屑及重复提示，父页面通过仅接收同源父窗口消息的接口更新报表；语言切换会保留所选国家和投放类型。配色保留浅蓝指标框、红涨绿跌、黑色表头、蓝橙热力图。

运行 `npm test` 执行生产构建及全部测试。若本地依赖使用跨目录符号链接，开发预览可用 `npm run dev -- --webpack`。
