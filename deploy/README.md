# 阿里云 ECS 部署指南

## 部署流程概览

```
本地开发 → 推送代码 → 服务器拉取 → 构建部署 → Nginx 反向代理
```

---

## 一、服务器购买与备案

### 1.1 购买 ECS
- 进入 [阿里云 ECS 控制台](https://ecs.console.aliyun.com/)
- 推荐配置：2核2G，40GB SSD
- 镜像：Ubuntu 22.04 64位

### 1.2 域名备案
- 进入 [阿里云备案控制台](https://beian.aliyun.com/)
- 准备材料：身份证正反面、手持身份证照片
- 审核时间：7-20 个工作日

---

## 二、服务器初始化

### 2.1 连接服务器
```bash
# 使用 SSH 连接（Windows 可用 PowerShell 或 Git Bash）
ssh root@你的服务器公网IP
```

### 2.2 上传并执行初始化脚本
```bash
# 在本地 PowerShell 中
scp deploy/setup-server.sh root@你的服务器IP:/root/
ssh root@你的服务器IP "chmod +x /root/setup-server.sh && /root/setup-server.sh"
```

脚本会自动安装：
- Node.js 20.x
- PM2（进程管理）
- Nginx（反向代理）
- Git
- 防火墙配置

---

## 三、部署应用

### 3.1 克隆代码到服务器
```bash
ssh root@你的服务器IP

# 克隆代码（替换为你的 Git 仓库地址）
cd /var/www
git clone https://github.com/你的用户名/organic-portfolio.git
cd organic-portfolio
```

### 3.2 配置环境变量
```bash
# 在服务器上创建生产环境变量文件
nano .env.production
```

添加以下内容：
```env
ADMIN_PASSWORD=你的管理员密码
JWT_SECRET=随机生成的密钥
QINIU_ACCESS_KEY=你的七牛云AccessKey
QINIU_SECRET_KEY=你的七牛云SecretKey
QINIU_BUCKET=portfolio-images
QINIU_DOMAIN=http://ta3w8xvob.hb-bkt.clouddn.com
QINIU_UPLOAD_URL=https://up-z1.qiniup.com
```

### 3.3 首次部署
```bash
# 安装依赖
npm ci

# 构建项目
npm run build

# 复制 PM2 配置
cp deploy/ecosystem.config.cjs ./

# 启动应用
pm2 start ecosystem.config.cjs
pm2 save
```

---

## 四、配置 Nginx

### 4.1 上传 Nginx 配置
```bash
# 在本地
scp deploy/nginx.conf root@你的服务器IP:/etc/nginx/sites-available/organic-portfolio

# 在服务器上
ssh root@你的服务器IP

# 修改配置中的域名
nano /etc/nginx/sites-available/organic-portfolio
# 将 your-domain.com 替换为你的域名

# 启用配置
ln -s /etc/nginx/sites-available/organic-portfolio /etc/nginx/sites-enabled/

# 测试配置
nginx -t

# 重载 Nginx
nginx -s reload
```

---

## 五、域名解析

### 5.1 添加 DNS 记录
进入阿里云域名控制台，添加 A 记录：

| 主机记录 | 记录类型 | 记录值 |
|---------|---------|--------|
| @ | A | 你的服务器公网IP |
| www | A | 你的服务器公网IP |

---

## 六、后续更新部署

### 方法一：手动部署
```bash
ssh root@你的服务器IP
cd /var/www/organic-portfolio
git pull
npm ci
npm run build
pm2 reload portfolio
```

### 方法二：使用部署脚本
```bash
# 在服务器上首次设置
chmod +x /var/www/organic-portfolio/deploy/deploy.sh

# 之后每次更新只需执行
cd /var/www/organic-portfolio
./deploy/deploy.sh
```

---

## 七、常用命令

### PM2 命令
```bash
# 查看状态
pm2 status

# 查看日志
pm2 logs portfolio

# 重启应用
pm2 reload portfolio

# 停止应用
pm2 stop portfolio

# 查看详细信息
pm2 show portfolio
```

### Nginx 命令
```bash
# 测试配置
nginx -t

# 重载配置
nginx -s reload

# 重启
systemctl restart nginx

# 查看状态
systemctl status nginx
```

---

## 八、故障排查

### 端口被占用
```bash
# 查看 3000 端口占用
sudo lsof -i :3000

# 杀掉进程
sudo kill -9 进程ID
```

### 查看应用日志
```bash
# PM2 日志
pm2 logs portfolio --lines 100

# Nginx 日志
tail -f /var/log/nginx/organic-portfolio-error.log
```

---

## 九、安全建议

1. **修改 SSH 端口**（默认 22 改为其他端口）
2. **禁用 root 远程登录**
3. **配置防火墙只开放必要端口**
4. **定期更新系统和依赖**
5. **配置 SSL 证书**（备案后使用 Let's Encrypt）

---

## 十、SSL 证书配置（备案后）

```bash
# 安装 Certbot
sudo apt-get install certbot python3-certbot-nginx

# 获取证书
sudo certbot --nginx -d your-domain.com -d www.your-domain.com

# 自动续期
sudo certbot renew --dry-run
```
