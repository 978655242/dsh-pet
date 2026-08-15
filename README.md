# dsh-pet

DeepSeek Harness 桌面宠物 —— 一只纯 CSS 画的橘色虎斑小猫，停在 Web 界面右下角悬浮层里，实时镜像 Agent 的运行状态：

| 状态 | 表现（纯动作，无文字） |
|---|---|
| 空闲 | 站姿闭眼睡，头顶冒泡泡 |
| 思考 | 抬头张望 + 眼珠上翻 |
| 干活 | 低头踏步 + 冒汗 |
| 出错 | 垂头耷耳 |
| 完成 | 跳一下 + 撒花 |

双击小猫会说「我正在工作呢」（Web Speech TTS 小孩声）；单击冒爱心。

## 这是什么

一个 DeepSeek Harness 的 **bundle**：`package.json` 声明 `dsh.bundle.patch`，指向本包的 `cordis.patch.yml`，后者往组合里插入一行 `pet` → `@978655242/dsh-pet`（**自引用**：这个包既是 bundle，又是它自己插入的插件）。

它是**双面（dual-face）包**：

- **host 半**（`main: lib/index.js`）：把 `agent/status`、`llm/stream`、`tools/execute`、`agent/error` 折叠成 `petStatus` Remote；
- **client 半**（`dsh.client → ./client`）：悬浮层里的猫，**自行 mount 自己的 petStatus Remote**，不依赖任何内置包的改动。

所以第三方安装无需修改内置包。

## 安装

```sh
# npm（若已发布）
dsh plugin --profile web add @978655242/dsh-pet

# GitHub 直装（本仓库）
dsh plugin --profile web add github:978655242/dsh-pet

# 本地
dsh plugin --profile web add ./dsh-pet
```

然后重启：

```sh
dsh --profile web
```

验证层已加载：

```sh
dsh --profile web --dump-config   # 应能看到 "# == @978655242/dsh-pet" 层
```

卸载：

```sh
dsh plugin --profile web remove @978655242/dsh-pet
```

## 无需构建权限

本仓库**提交了构建产物 `lib/`**（host `lib/index.js` + client `lib/client.js`），所以 `dsh plugin add github:...` 不需要 `prepare` 脚本、不会触发 pnpm ≥10 的 `allowBuilds` 拦截。

## 目录结构

```
dsh-pet/
├── package.json       # 双面包：main(host) + dsh.client(browser) + dsh.bundle(patch)
├── cordis.patch.yml   # 自引用的单行 patch
├── lib/               # 构建产物（分发的实际内容）
│   ├── index.js       #   host 半（PetStatusGateway）
│   └── client.js      #   client 半（浏览器 bundle，含自挂载的 Remote）
├── src/               # 源码镜像（参考用，不参与本仓库构建）
└── scripts/sync-from-monorepo.sh   # 从 monorepo 重新构建并同步产物
```

## 修改宠物

源码的权威位置在 DeepSeek Harness monorepo 的 `packages/host/pet-status` 与 `packages/client/ui-pet`。改完之后在 monorepo 里重新构建，再把产物同步过来：

```sh
DSH_ROOT=/path/to/deepseek-harness bash scripts/sync-from-monorepo.sh
```

## 运行时依赖

这个包在运行时只依赖安装自带的框架包（peerDependencies，通过 profile 的 `profiles/node_modules` 兜底解析）：

- host 半：`@deepseek-ai/dsh-typert-protocol`（`@deepseek-ai/cordis` 由其传递）
- client 半：`react`（平台模块）

其余（zod、样式、Remote 描述符）都已打进产物。

## License

MIT
