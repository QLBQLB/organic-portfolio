#!/bin/bash

# 阿里云 ECS 初始化脚本
# 使用方法: sudo ./setup-server.sh

set -e

echo "========================================="
echo "  初始化阿里云 ECS 服务器环境"
echo "========================================="

# 更新系统
echo "[1/8] 更新系统包..."
sudo apt-get update -y
sudo apt-get upgrade -y

# 安装 Node.js 20.x
echo "[2/8] 安装 Node.js 20.x..."
curl -fsSL https://deb.nodesource.com/setup_20.x | sudo -E bash -
sudo apt-get install -y nodejs

# 安装 PM2
echo "[3/8] 安装 PM2..."
sudo npm install -g pm2

# 安装 Nginx
echo "[4/8] 安装 Nginx..."
sudo apt-get install -y nginx

# 安装 Git
echo "[5/8] 安装 Git..."
sudo apt-get install -y git

# 配置防火墙
echo "[6/8] 配置防火墙..."
sudo ufw allow 22/tcp
sudo ufw allow 80/tcp
sudo ufw allow 443/tcp
sudo ufw --force enable

# 创建应用目录
echo "[7/8] 创建应用目录..."
sudo mkdir -p /var/www/organic-portfolio
sudo chown -R $USER:$USER /var/www/organic-portfolio

# 配置 PM2 开机自启
echo "[8/8] 配置 PM2 开机自启..."
pm2 startup systemd -u $USER --hp /home/$USER

echo ""
echo "========================================="
echo "  服务器环境初始化完成！"
echo "========================================="
echo ""
echo "版本信息:"
node -v
npm -v
nginx -v
pm2 -v
echo ""
echo "接下来:"
echo "1. 克隆代码到 /var/www/organic-portfolio"
echo "2. 复制 .env.production 文件"
echo "3. 运行部署脚本"
