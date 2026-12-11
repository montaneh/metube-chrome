# MeTube for Chrome

一个轻量的 Chrome Manifest V3 扩展，把 YouTube 页头换成 MeTube，并为标签页图标、视频进度条及其拖动圆点、缩略图观看进度、Shorts 图标和通知角标统一配色。默认只替换按钮中的品牌红色，原本的黑色按钮、文字和选中状态保留原样。

默认主题为翡翠绿。点击工具栏中的 MeTube 图标，可以切换六种预设、用取色器选色或输入六位十六进制颜色值。字标中的 **Me** 跟随主题色，**Tube** 在浅色模式下为纯黑，在深色模式下为纯白。页头跟随 YouTube 的外观设置，插件面板跟随系统的深浅模式。页头、面板、标签页和工具栏的播放图标均从左上角的主题色渐变到右下角的同系浅色。关闭主题即可恢复网页原有样式。

## 中英文界面

YouTube 主站的导航、头像菜单以及 Studio 的频道标签、搜索提示和部分说明会按当前文案自动切换人称。简体和繁体中文的「你」「您」显示为「我」，「你的」「您的」显示为「我的」。例如「你的频道」变为「我的频道」，「搜尋你的頻道」变为「搜尋我的頻道」。无需在插件里选择语言。

## 侧栏与头像菜单

在英文侧栏和头像菜单中，You、Your 和 YouTube 分别显示为 Me、My 和 MeTube。例如，Your videos 变为 My videos，View your channel 变为 View my channel，Your data in YouTube 变为 My data in MeTube。展开和折叠侧栏的提示文字也会同步更新。Premium、Music、Kids 和 Labs 的红色图标跟随主题色。

这些变化只影响本机界面，不修改链接地址、账号名称或视频内容。关闭主题后恢复原有文案和图标。

## YouTube Studio

在 `studio.youtube.com`，顶栏播放图标、标签页图标和 **S** 共享 MeTube 的预设或自定义颜色。**tudio** 在浅色顶栏上为纯黑，在深色顶栏上为纯白。点击标志仍会回到频道仪表盘。

英文侧栏、搜索提示和频道自定义页的说明采用第一人称，例如 My channel、Search across my channel 和 represents me and my content。只调整界面显示，不改写输入值、频道名称、简介、视频或评论。关闭主题可恢复原样。Studio 单独加载样式，保留后台的警告颜色和图表配色。

## 视频卡片悬停

鼠标移到 YouTube 首页的视频卡片上时，卡片底色、标题、频道名和观看信息会跟随主题色，并根据深浅模式调整对比度。移开鼠标后恢复原样。此效果随 MeTube 总开关生效，独立于下方的按钮交互设置。

## 按钮交互

在 MeTube 面板中打开「按钮交互跟随主题色」，即可让 YouTube 页面上的按钮在悬停时显示浅色高亮，按下时加深，用 Tab 键聚焦时显示主题色轮廓。交互结束后恢复原色。禁用的按钮不参与高亮。

此选项默认关闭，设置会保存在本机，对已加载新版扩展的标签页即时生效。关闭 MeTube 总开关会暂停按钮效果，重新启用时保留上次选择。

## 安装与更新

1. 到 [最新版本](https://github.com/montaneh/metube-chrome/releases/latest) 下载 ZIP，解压到一个固定位置。
2. 打开 Chrome 的 `chrome://extensions/`，开启“开发者模式”。
3. 点击“加载已解压的扩展程序”，选择直接包含 `manifest.json` 的文件夹。
4. 刷新已经打开的 YouTube 和 Studio 标签页。

更新时，把新版文件覆盖到同一目录，在扩展管理页点击 MeTube 的“重新加载”，再刷新 YouTube。Chrome 加载本地扩展后不会自动拉取 GitHub 发布的更新。

### 用 Git 跟踪更新

首次使用时克隆仓库，直接在 Chrome 中加载克隆出的 `metube-chrome` 目录。源码无需安装依赖或编译。

```sh
git clone https://github.com/montaneh/metube-chrome.git
```

以后在该目录执行以下命令，再到 Chrome 重新加载扩展并刷新 YouTube。

```sh
git pull --ff-only
```

## 权限与隐私

扩展使用 `storage` 在本机保存开关和配色。内容脚本只匹配 `www.youtube.com`、`m.youtube.com`、`music.youtube.com` 和 `studio.youtube.com`。主要样式适配桌面版 YouTube，其他界面的覆盖范围可能有所不同。扩展不收集浏览数据，也不主动发送网络请求。

## 反馈与许可

YouTube 改版后，如果某个控件没有跟随主题，请在 [Issues](https://github.com/montaneh/metube-chrome/issues) 说明页面类型、浏览器版本和复现步骤。提交截图前请遮挡个人信息。

MeTube 是独立项目，与 YouTube 或 Google 没有关联。源码采用 [MIT 许可证](LICENSE)。
