# 陕北说书数字博物馆 · 线上部署与更新说明

## 线上地址

- 入口（对外只发这一条）：https://jiarui0322.github.io/shuochang-museum/
- 三维展厅分站：https://jiarui0322.github.io/shuochang-unity/

两个地址都走 GitHub Pages 免费托管，HTTPS 已开启，国内直连即可打开（慢时挂代理）。入口页里的「器乐展厅」不是跳转，而是把分站用 iframe 嵌进来，地址栏和版式不变，访客感知仍是一个网站。

## 仓库结构

| 仓库 | 内容 | 体积 |
|---|---|---|
| `JIARUI0322/shuochang-museum` | index.html、cover.mp4、brand-logo.png、guadafeng-web、sanxian-web、shishichengsheng-web、xinhuo-web | 约 560 MB / 353 个文件 |
| `JIARUI0322/shuochang-unity` | unity-exhibit 整个 Unity WebGL 构建 | 约 450 MB / 34 个文件 |

- 4 个 zip 压缩包没有上传（`gitignore` 已排除）：单个超过 GitHub 100 MB 硬限制，且与目录内容重复。
- 主站仓库不收录 `unity-exhibit/`（同样在 `gitignore` 里），所以本地目录仍保留完整 Unity 构建，只有推送时才分开。

## 日常更新

改完文件后，主站在项目根目录执行：

```powershell
cd "E:\作业\大三\数字界面设计\界面\界面"
git add -A
git commit -m "改了什么"
git push
```

只动了三维展厅时，进 `unity-exhibit` 目录再推一次：

```powershell
cd "E:\作业\大三\数字界面设计\界面\界面\unity-exhibit"
git add -A
git commit -m "展厅改了什么"
git push
```

推送后 Pages 会在 1–2 分钟自动重建（分支部署，不消耗 Actions 额度）。看到旧版先强刷 `Ctrl + F5`，或在链接后加 `?v=日期`。

## 推送不通时的处理

国内直连 GitHub 推送常被重置，看到 `Connection was reset` 不是代码问题。按顺序试：

1. 挂着本地代理再推（本机系统代理是 `127.0.0.1:7892`）：
   ```powershell
   git -c http.proxy="socks5h://127.0.0.1:7892" push
   ```
2. 一次推太多也会被断，按目录分批：先 `git add 某个子目录 && git commit && git push`，再推下一批。已推上去的部分不会重传。
3. 仍然失败就换网络（手机热点）再推，或把当天要改的文件单独提交。

## 入口页与展厅的联动

入口页 `index.html` 里有一行：

```js
const UNITY_SRC=/github\.io$/i.test(location.hostname)?'https://jiarui0322.github.io/shuochang-unity/':'unity-exhibit/index.html';
```

- 线上（`*.github.io`）自动指向分站；
- 本地双击或本地起服务器时仍用同目录的 `unity-exhibit/index.html`，离线包不受影响。
- 如果以后改了分站仓库名，改这一行里的地址即可，其余相对路径（世事成声、新火、说书、三弦、`cover.mp4`）都不用动。

## 限额与注意

- 免费 Pages 只能从公开仓库发布；仓库转私有后站点会停。源码与调研数据对所有人可见。
- 单站发布上限 1 GB、仓库建议不超过 1 GB；带宽 100 GB/月软限制。主站一次完整体验约 560 MB，Unity 展厅一次加载约 450 MB，正常课程展示用量足够，大规模传播会变慢。
- 媒体文件每次替换都会在 git 历史里留一份，仓库会慢慢变大；超过约 700 MB 建议把视频/音频挪到对象存储，或重新开一个仓库。
- 部署时创建的临时凭证：仓库 Settings → Deploy keys 里的 `agent-push-v2` / `doubao-agent-push` 可以删除；GitHub 账号的授权（Settings → Applications）也可以随时撤销。
