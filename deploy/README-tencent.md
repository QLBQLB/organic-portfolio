# 腾讯云轻量应用服务器 - organic-portfolio 部署指南

## 快速部署流程

### 1. 购买服务器

- 访问：https://cloud.tencent.com/product/lighthouse
- 推荐配置：2核2G，Ubuntu 22.04
- 新人价格：约 ¥50-100/年

---

### 2. 上传部署文件

在本地 PowerShell 中执行（替换 IP 地址）：

```powershell
# 上传初始化脚本
scp deploy/setup-server.sh root@你的服务器IP:/root/

# 上传部署脚本
scp deploy/deploy.sh root@你的服务器IP:/root/
scp deploy/ecosystem.config.cjs root@你的服务器IP:/root/
scp deploy/nginx-ip.conf root@你的服务器IP:/root/
```

---

### 3. 初始化服务器

```bash
# SSH 连接服务器
ssh root@你的服务器IP

# 执行初始化脚本
chmod +x /root/setup-server.sh
/root/setup-server.sh
```

---

### 4. 部署应用

```bash
# 安装 Node.js 20.x
curl -fsSL https://deb.nodesource.com/setup_20.x | sudo -E bash -
sudo apt-get install -y nodejs

# 克隆代码（替换为你的仓库地址）
cd /var/www
git clone https://github.com/你的用户名/organic-portfolio.git
cd organic-portfolio

# 创建生产环境变量
nano .env.production
```

添加以下内容：
```env
ADMIN_PASSWORD=你的管理员密码
JWT_SECRET=随机生成的密钥字符串
QINIU_ACCESS_KEY=你的七牛云AccessKey
QINIU_SECRET_KEY=你的七牛云SecretKey
QINIU_BUCKET=portfolio-images
QINIU_DOMAIN=http://ta3w8xvob.hb-bkt.clouddn.com
QINIU_UPLOAD_URL=https://up-z1.qiniup.com
```

继续部署：
```bash
# 安装依赖
npm ci

# 构建项目
npm run build

# 安装 PM2
sudo npm install -g pm2

# 启动应用
pm2 startup
cp /root/ecosystem.config.cjs ./
pm2 start ecosystem.config.cjs
pm2 save
```

---

### 5. 配置 Nginx

```bash
# 安装 Nginx
sudo apt-get install -y nginx

# 配置 Nginx
sudo cp /root/nginx-ip.conf /etc/nginx/sites-available/organic-portfolio
sudo ln -s /etc/nginx/sites-available/organic-portfolio /etc/nginx/sites-enabled/
sudo rm /etc/nginx/sites-enabled/default
sudo nginx -t
sudo nginx -s reload
```

---

### 6. 配置防火墙

在腾讯云控制台 → 轻量服务器 → 防火墙，添加规则：

| 协议 | 端口 | 说明 |
|------|------|------|
| TCP | 22 | SSH |
| TCP | 80 | HTTP |
| TCP | 443 | HTTPS |

---

### 7. 访问网站

在浏览器输入：`http://你的公网IP`

---

## 常用命令

```bash
# 查看应用状态
pm2 status

# 查看日志
pm2 logs portfolio

# 重启应用
pm2 reload portfolio

# 查看 Nginx 状态
sudo systemctl status nginx

# 重载 Nginx
sudo nginx -s reload
```

---

## 后续更新

```bash
ssh root@你的服务器IP
cd /var/www/organic-portfolio
git pull
npm ci
npm run build
pm2 reload portfolio
```

---

## 备案说明

如果以后想绑定域名：
1. 在腾讯云备案控制台提交备案
2. 备案通过后，在域名控制台添加 A 记录指向服务器 IP
3. 修改 Nginx 配置使用域名
