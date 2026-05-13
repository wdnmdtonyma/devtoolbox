# DevToolBox - 部署与变现指南

## 🚀 一键部署到 Vercel（免费）

```bash
# 1. 安装 Vercel CLI
npm i -g vercel

# 2. 部署（第一次会要求登录）
cd devtools-site
vercel

# 3. 绑定自定义域名（可选，在 Vercel 面板操作）
```

部署完成后你会获得一个 `xxx.vercel.app` 的免费域名。

## 💰 变现方式（按优先级排序）

### 方式一：Google Adsense 广告（被动收入）
1. 前往 https://adsense.google.com 注册
2. 添加你的网站域名
3. 获取广告代码
4. 替换项目中 `src/components/AdSlot.tsx` 里的注释为真实广告代码
5. 预期收入：$1-5/千次页面浏览

### 方式二：赞助/Buy Me a Coffee
1. 注册 https://buymeacoffee.com
2. 在 Footer 添加赞助链接
3. 开发者社区赞助意愿较高

### 方式三：付费 API 访问（高级）
1. 添加 API 路由，对外提供批量处理接口
2. 通过 Stripe 或 LemonSqueezy 收费
3. $9.99/月 不限调用

## 📈 获取流量

### SEO（长期）
- 所有页面已内置 SEO 元数据
- sitemap.xml 已自动生成
- 提交到 Google Search Console: https://search.google.com/search-console

### 社交媒体（短期）
- 在 Reddit r/webdev, r/programming 分享
- 在 Hacker News 发帖 (Show HN: DevToolBox - Privacy-first developer tools)
- 在 Twitter/X 上发帖带 #devtools #webdev 标签
- 在 Product Hunt 上发布

### 开发者社区
- Dev.to 写文章介绍
- GitHub 开源（引流到网站）
- 在 Stack Overflow 相关问题下提供有用回答并附链接

## 🔑 域名建议
- devtoolbox.dev (~$12/年)
- devtoolkit.io (~$30/年)
- 或使用免费的 Vercel 子域名先启动
