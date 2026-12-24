# 陕北说书数字博物馆 · 上线 GitHub Pages 说明

## 一、体检结论

- 静态可运行：全部为 HTML / JS / WASM / 媒体文件，无后端、无数据库。`local.py`、`START.cmd` 只是本地双击启动器（带 Range 与 `.wasm` MIME 的静态服务器），上线后可以不用。
- 不适合"整包单站"上线：非 zip 文件共 1011 MB，顶到 Pages「发布站点 ≤1 GB、源仓库建议 ≤1 GB」的上限；4 个 zip 里 3 个超过 100 MB 单文件硬限制（推送会被拒绝）；1 GB artifact 还容易撞上「单次部署 10 分钟超时」。
- 已扫描 53 个文本文件，无 API Key / token / 手机号 / 邮箱 / 身份证 / 本地绝对路径，可直接公开。
- 拆分硬约束：`sanxian-web/offline.html` 通过 `../guadafeng-web/package/...` 加载模型，**sanxian 与 guadafeng 必须同站同级**，不能分到两个仓库。

## 二、推荐路线 A：拆两站

| 仓库 | 含 | 体积 |
|---|---|---|
| `shuochang-museum`（主站） | 入口 index.html、cover.mp4、brand-logo.png、guadafeng-web、sanxian-web、shishichengsheng-web、xinhuo-web | ≈559 MB |
| `shuochang-unity`（展厅分站） | unity-exhibit 整个目录 | ≈452 MB |

### 1. 主站仓库

在项目根目录 `E:\作业\大三\数字界面设计\界面\界面` 执行：

```powershell
# 先取消 .gitignore 里 "# unity-exhibit/" 这一行的注释，让主站不收录 452MB 的 Unity 构建
git init -b main
git config user.name  "你的名字"
git config user.email "你的邮箱"
git add -A
git commit -m "init: 陕北说书数字博物馆主站"
gh repo create shuochang-museum --public --source . --remote origin --push
```

### 2. 展厅分站仓库

```powershell
cd "E:\作业\大三\数字界面设计\界面\界面\unity-exhibit"
git init -b main
git add -A
git commit -m "init: 陕北说书数字展厅（Unity WebGL）"
gh repo create shuochang-unity --public --source . --remote origin --push
```

### 3. 打开自动部署

两个仓库各自：Settings → Pages → Source 选 **Deploy from a branch** → Branch 选 `main`、目录选 `/(root)` → Save。
首次构建约 1–3 分钟，之后每次 `git push` 自动重建（无需 GitHub Actions）。

### 4. 改一处跨站地址

主站入口页 `index.html` 里指展厅的那处 iframe（目前是 `unity-exhibit/index.html`），改成：

```
https://<你的用户名>.github.io/shuochang-unity/
```

其余相对路径（`shishichengsheng-web/`、`xinhuo-web/`、`guadafeng-web/`、`sanxian-web/`、`cover.mp4`、`music0.wav`）保持不动。

### 5. 上线后自检

- `https://<你的用户名>.github.io/shuochang-museum/`：封面 → 进入 → 四个展项能切换；影像长廊 70 段预览能播。
- `https://<你的用户名>.github.io/shuochang-unity/`：加载条走满，三维展厅可操作。
- 手势交互首次会弹摄像头授权（Pages 是 HTTPS，符合浏览器的安全要求）。
- 抽查资源响应头：`curl -I https://<你的用户名>.github.io/shuochang-museum/cover.mp4` 应为 200 且带 `content-type: video/mp4`。

## 三、之后的更新方法

```powershell
cd "E:\作业\大三\数字界面设计\界面\界面"
git add -A
git commit -m "改了什么"
git push
```

- 推送后 1–2 分钟 Pages 自动重建；浏览器若看到旧版，按 `Ctrl + F5` 强刷，或在链接后加 `?v=日期`。
- 只改了 `unity-exhibit` 里的内容，就要在 `unity-exhibit` 目录里再 commit + push 一次。
- 二进制大文件（视频、音频、`.task`、Unity 分片）每次替换都会在 git 历史里永久留一份，仓库会持续变大：超过 ~700 MB 就该考虑把媒体搬到对象存储（路线 C）。

## 四、另外两条路线（按需替换）

- **路线 B（最轻）**：只推入口页 + `xinhuo-web`（≈56 MB）。Unity、陕北说书手势、三弦、世事成声四个面板改成"请在本机打开完整版"，或在入口页暂时隐藏。
- **路线 C（国内访问最稳）**：全量 1 GB 放阿里云 OSS / 腾讯云 COS 静态网站托管——单文件无 100 MB 限制、原生支持 Range、可挂 CDN 与自定义域名，费用约几毛钱/月；GitHub 只存代码（可设私有仓库）。要点：Bucket 设为公共读 → 开启"静态网站托管" → 默认首页 `index.html` → 上传整个目录（保留相对路径）。

## 五、注意事项

- GitHub 免费账号的 Pages 只能从**公开仓库**发布；私有仓库发布需要 Pro/Team。
- `wave.js`（75.6 MB）、`songs.js`（58.5 MB）推送时会有 >50 MB 的警告，属正常，可以继续。
- Pages 有 100 GB/月带宽软限制。Unity 展厅一次加载约 452 MB，主站完整体验约 560 MB，一个月只够上百次级别的完整访问；对外大量展示建议走路线 C 或加 CDN。
