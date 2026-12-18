# MeTube for Chrome · YouTube 主题 Chrome 扩展

[项目主页](https://montaneh.github.io/metube-chrome/) · [Project website](https://montaneh.github.io/metube-chrome/en/) · [中文](#中文) · [English](#english) · [下载最新版本 / Latest release](https://github.com/montaneh/metube-chrome/releases/latest)

让 YouTube 和 YouTube Studio 用上你喜欢的颜色。把「你的频道」变成「我的频道」。

Choose a color for YouTube and YouTube Studio. Turn “Your channel” into “My channel.”

## 中文

MeTube 是一款开源的 Chrome 扩展。它在本机调整 YouTube 和 Studio 的外观与部分界面文字。点击工具栏中的 MeTube 图标即可选色，关闭主题即可恢复原样。

**开发与维护**　黄梦婷（Montane Huang），也使用 Montane 和 Montane Hwang。

**原始创意来自高嘉丰 Jiafeng。**

### 安装

1. 打开 [最新版本](https://github.com/montaneh/metube-chrome/releases/latest)，在 **Assets** 中下载 **Source code (zip)**，解压到一个固定位置。
2. 在 Chrome 地址栏输入 `chrome://extensions/`，开启右上角的**开发者模式**。
3. 点击**加载已解压的扩展程序**，选择直接包含 `manifest.json` 和 `_locales` 的文件夹。
4. 刷新已经打开的 YouTube 和 Studio 页面。点击 Chrome 的扩展程序图标，找到 **MeTube Logo**，可将它固定到工具栏。

### 使用说明

- **选择颜色**。默认使用翡翠绿。可以选择六种预设、使用取色器，或输入六位十六进制色值，例如 `#27D980`。设置会保存在本机，已加载插件的页面即时换色。
- **查看标志**。MeTube 的 **Me** 和 Studio 的 **S** 跟随主题色。**Tube** 和 **tudio** 在浅色背景上为黑色，深色背景上为白色。播放图标从主题色渐变到同系浅色，标签页和工具栏图标同步更新。
- **观看视频**。进度条、拖动圆点、缩略图观看进度、Shorts 图标、通知角标以及侧栏的品牌红色跟随主题。鼠标悬停在首页视频卡片上时，背景和文字会随主题调整。
- **设置按钮交互**。默认保留黑色按钮。开启「按钮交互跟随主题色」后，YouTube 按钮会在悬停、按下或键盘聚焦时高亮。Studio 的图表和警告保留原色。
- **切换语言**。设置面板跟随 Chrome 的界面语言，支持简体中文、繁体中文和英文，其他语言默认显示英文。展开「使用说明 · Guide」可以同时查看中英文说明。
- **恢复原样**。关闭面板右上角的开关即可恢复网站原有的标志、颜色和文字，再次开启时会沿用已保存的配色。

### 页面文字

YouTube 的侧栏、头像菜单以及 Studio 的频道标签、搜索提示和部分说明会根据页面原文自动调整人称。页面语言与插件面板语言可以不同。

| 原文 | 开启 MeTube 后 |
| --- | --- |
| 你、您 | 我 |
| 你的频道 | 我的频道 |
| 搜尋您的頻道 | 搜尋我的頻道 |
| Your videos | My videos |
| Your data in YouTube | My data in MeTube |

链接地址和点击行为保持不变。插件不会改写频道名称、视频标题、评论或输入内容。

### 更新

本地加载的扩展不会自动从 GitHub 更新。将新版 ZIP 解压后，把文件和 `_locales` 等子目录一起复制到原插件目录，覆盖旧文件。在 `chrome://extensions/` 中点击 MeTube 卡片上的**重新加载**，再刷新 YouTube 和 Studio。

也可以用 Git 安装。首次运行以下命令，按安装步骤加载 `metube-chrome` 目录。后续更新时在该目录执行 `git pull --ff-only`，然后重新加载扩展并刷新页面。无需编译。

```sh
git clone https://github.com/montaneh/metube-chrome.git
```

### 权限、隐私与反馈

MeTube 使用 Chrome Manifest V3，仅通过 `storage` 在本机保存设置。内容脚本匹配 `www.youtube.com`、`m.youtube.com`、`music.youtube.com` 和 `studio.youtube.com`。主要适配桌面版 YouTube 和 Studio，其他界面的覆盖范围可能有所不同。插件不收集浏览数据，也不主动发送网络请求。

遇到问题时，请在 [Issues](https://github.com/montaneh/metube-chrome/issues) 提供页面类型、浏览器版本和复现步骤。请先遮挡截图中的个人信息。

MeTube 是独立项目，与 YouTube 或 Google 没有关联。源码采用 [MIT 许可证](LICENSE)。

## English

MeTube is an open-source Chrome extension that changes the look of YouTube and Studio and personalizes selected interface labels on your device. Click the toolbar icon to pick a color. Turn the theme off to restore the original appearance.

**Developer and maintainer**　Montane Huang (黄梦婷), also known as Montane and Montane Hwang.

**Original idea by Jiafeng (高嘉丰).**

### Install

1. Open the [latest release](https://github.com/montaneh/metube-chrome/releases/latest). Under **Assets**, download **Source code (zip)** and extract it to a folder you plan to keep.
2. Enter `chrome://extensions/` in Chrome’s address bar and turn on **Developer mode**.
3. Click **Load unpacked** and select the folder that directly contains `manifest.json` and `_locales`.
4. Refresh any open YouTube and Studio tabs. Open Chrome’s Extensions menu and pin **MeTube Logo** for quick access.

### How to use MeTube

- **Pick a color.** Emerald is the default. Choose one of six presets, use the color picker, or enter a six-digit hex code such as `#27D980`. Preferences stay on this device. Tabs running the extension update immediately.
- **Check the logos.** **Me** in MeTube and **S** in Studio use your theme color. **Tube** and **tudio** appear black on light backgrounds and white on dark ones. The play icon fades to a lighter shade of the same color. Tab and toolbar icons match.
- **Watch videos.** The playback bar, scrubber, thumbnail progress, Shorts icon, notification badges and red sidebar icons use your color. Hover over a video card on the home page to see the background and text adapt to the theme.
- **Highlight buttons.** Black buttons keep their original color by default. Turn on **Highlight buttons** for theme-colored feedback on hover, press and keyboard focus on YouTube. Studio charts and warnings retain their original colors.
- **Choose a language.** The panel follows Chrome’s interface language. It supports English, Simplified Chinese and Traditional Chinese, with English as the fallback. Expand **Guide · 使用说明** to see both languages together.
- **Restore the original appearance.** Turn off the switch at the top right of the panel to restore the site’s logos, colors and labels. Your color will be ready when you switch the theme back on.

### Interface labels

MeTube personalizes the YouTube sidebar and account menu, plus channel labels, search prompts and selected help text in Studio. It follows the text on the page even when Chrome uses a different language.

| Original | With MeTube |
| --- | --- |
| You | Me |
| Your channel | My channel |
| Search across your channel | Search across my channel |
| Your data in YouTube | My data in MeTube |
| 你的频道 | 我的频道 |

Links keep their original destinations and behavior. MeTube leaves channel names, video titles, comments and anything you type untouched.

### Update

Unpacked extensions do not update automatically from GitHub. Extract the latest ZIP and copy its contents, including the `_locales` folder, over the files in the original extension folder. Click **Reload** on the MeTube card at `chrome://extensions/`, then refresh YouTube and Studio.

If you prefer Git, clone the repository once and load the `metube-chrome` folder using the steps above. For future updates, run `git pull --ff-only` inside that folder, then reload the extension and refresh your tabs. No build step is required.

```sh
git clone https://github.com/montaneh/metube-chrome.git
```

### Permissions, privacy and feedback

MeTube uses Chrome Manifest V3 and the `storage` permission to save settings locally. Content scripts run on `www.youtube.com`, `m.youtube.com`, `music.youtube.com` and `studio.youtube.com`. The extension focuses on desktop YouTube and Studio. Coverage may vary on other interfaces. It collects no browsing data and makes no network requests of its own.

To report a problem, [open an issue](https://github.com/montaneh/metube-chrome/issues) with the page type, browser version and steps to reproduce it. Hide personal information in screenshots before posting.

MeTube is an independent project with no affiliation with YouTube or Google. The source code is available under the [MIT License](LICENSE).
