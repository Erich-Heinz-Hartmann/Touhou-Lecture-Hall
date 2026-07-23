# 东方大讲堂

一个介绍东方Project的静态网站，涵盖作者、历史、世界观、角色、二次创作等内容。

---

## 反抄袭声明

本项目为个人网页作品，欢迎参考学习，但**请勿直接抄袭或原封不动提交为他人作业**。

如引用或借鉴，请注明出处。

尊重原创，尊重学术诚信。

---

## 项目信息

- **作者：** Erich Heinz Hartmann
- **技术栈：** HTML + CSS + JavaScript（原生）

---

## 目录结构

```
├── index.html          # 首页：幻想缘起（东方Project概述）
├── author.html         # 创世神主（ZUN介绍）
├── history.html        # 东方简史（六个发展阶段）
├── world.html          # 桃源秘境（幻想乡世界观）
├── characters.html     # 角色形象（人物综述）
├── characters2.html    # 部分角色介绍（28个角色卡片）
├── culture.html        # 二次创作（同人文化）
├── resources.html      # 相关资源（外部链接）
├── thanks.html         # 网页作者（致谢与感言）
├── introduce.html      # 入口封面页（含BGM播放器）
├── intro.html          # 启动页（倒计时自动跳转）
├── css/
│   └── style.css       # 全局样式
├── js/
│   ├── components.js   # 导航栏与页脚组件化注入
│   └── musicPlayer.js  # BGM播放器
├── images/             # 图片资源（含角色立绘）
├── audio/              # 背景音乐（5首东方BGM）
└── README.md
```

---

## 运行方式

直接用浏览器打开 `index.html` 即可，无需构建或服务器。

部署到 GitHub Pages 后会自动以 `index.html` 作为入口。

---

## 设计说明

- 导航栏和页脚通过 `js/components.js` 动态注入，一处修改全局生效
- CSS 使用变量统一管理颜色和字体
- 角色页使用 CSS Grid 实现响应式卡片布局，悬停显示角色介绍
- 封面页 (`introduce.html`) 提供 BGM 播放器，曲目自动连播

---

## 参考资料

- [THBWiki](https://thwiki.cc)
- [Touhou Wiki](https://touhouwiki.net/)
- [东方吧](https://tieba.baidu.com/f?kw=%E4%B8%9C%E6%96%B9)
