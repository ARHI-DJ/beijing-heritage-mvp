# 用 GitHub Pages 分享网页

推荐第一次使用 GitHub 的用户先用 GitHub Desktop 操作，不需要输入 Git 命令。

## 一、创建仓库

1. 登录 GitHub。
2. 点击右上角 `+`，选择 `New repository`。
3. 仓库名建议填写 `beijing-heritage-mvp`。
4. 可见性选择 `Public`。
5. 不要勾选自动创建 README、`.gitignore` 或 License。
6. 点击 `Create repository`。

## 二、用 GitHub Desktop 上传当前项目

1. 安装并登录 GitHub Desktop。
2. 点击 `File` → `Add local repository`。
3. 选择当前项目目录 `D:\BEIJING名城体检`。
4. 在左下角提交说明中填写：`Initial project upload`。
5. 点击 `Commit to main`。
6. 点击顶部的 `Publish repository`。
7. 仓库名填写 `beijing-heritage-mvp`，取消 `Keep this code private`。
8. 点击发布。

## 三、开启网页分享

1. 打开 GitHub 上的仓库页面。
2. 进入 `Settings` → `Pages`。
3. `Build and deployment` 的 Source 选择 `Deploy from a branch`。
4. Branch 选择 `main`，目录选择 `/(root)`。
5. 点击 `Save`。
6. 等待 1～3 分钟，刷新 Pages 设置页。

页面地址通常是：

```text
https://你的GitHub用户名.github.io/beijing-heritage-mvp/
```

把这个链接发给别人，即可直接在手机或电脑浏览器打开。

## 四、后续更新

修改文件后，在 GitHub Desktop 中填写这次修改的说明，依次点击：

```text
Commit to main → Push origin
```

GitHub Pages 会自动更新，通常等待几十秒至几分钟即可。

## 重要提醒

- 当前 `.gitignore` 已忽略 `dist` 构建产物、缓存和本地预览文件，网页源码、案例图片和文档会正常上传。
- 如果创建仓库时已经生成了 README，GitHub Desktop 可能提示远程内容不一致。此时不要强制推送，应先拉取并合并。
- 不要把密码、Token、`.env` 或私人密钥提交到仓库。
