#!/bin/bash

# 腾讯云轻量服务器初始化脚本
# 使用方法: sudo ./setup-tencent.sh

set -e

echo "========================================="
echo "  初始化腾讯云轻量服务器"
echo "========================================="

# 更新系统
echo "[1/7] 更新系统包..."
sudo apt-get update -y
sudo apt-get upgrade -y

# 安装 Node.js 20.x
echo "[2/7] 安装 Node.js 20.x..."
curl -fsSL https://deb.nodesource.com/setup_20.x | sudo -E bash -
sudo apt-get install -y nodejs

# 安装 PM2
echo "[3/7] 安装 PM2..."
sudo npm install -g pm2

# 安装 Nginx
echo "[4/7] 安装 Nginx..."
sudo apt-get install -y nginx

# 安装 Git
echo "[5/7] 安装 Git..."
sudo apt-get install -y git

# 创建应用目录
echo "[6/7] 创建应用目录..."
sudo mkdir -p /var/www/organic-portfolio
sudo chown -R $USER:$USER /var/www

# 配置 PM2 开机自启
echo "[7/7] 配置 PM2 开机自启..."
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
echo "1. 克隆代码: git clone 你的仓库地址 /var/www/organic-portfolio"
echo "2. 配置 .env.production 环境变量"
echo "3. 运行: cd /var/www/organic-portfolio && npm ci && npm run build"
echo "4. 启动: pm2 start ecosystem.config.cjs"
