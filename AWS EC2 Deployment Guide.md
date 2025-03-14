# AWS EC2 Deployment Guide

This guide explains how to deploy this React application on an AWS EC2 instance for production use.

## Prerequisites

- AWS Account with EC2 access
- SSH client (PuTTY for Windows or Terminal for Linux/Mac)
- Node.js and npm installed locally
- AWS EC2 key pair (.pem file)

## 1. EC2 Instance Setup

### Launch EC2 Instance
1. Go to AWS Console → EC2 → Launch Instance
2. Choose Ubuntu Server 22.04 LTS
3. Select t2.micro (or larger as needed)
4. Configure Security Group:
   - Allow SSH (Port 22)
   - Allow HTTP (Port 80)
   - Allow HTTPS (Port 443)
5. Create or select an existing key pair
6. Launch instance

## 2. Connect to EC2 Instance

```bash
# For Windows (using PowerShell)
ssh -i "path\to\your-key.pem" ubuntu@your-ec2-public-ip

# For Linux/Mac
chmod 400 path/to/your-key.pem
ssh -i "path/to/your-key.pem" ubuntu@your-ec2-public-ip
```

## 3. Install Required Software

```bash
# Update system
sudo apt update
sudo apt upgrade -y

# Install Node.js and npm
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt install -y nodejs

# Install nginx
sudo apt install nginx -y

# Install PM2 globally
sudo npm install pm2 -g
```

## 4. Configure Nginx

Create nginx configuration:

```bash
sudo nano /etc/nginx/sites-available/react-app
```

Add this configuration:

```nginx
server {
    listen 80;
    server_name your_domain_or_ip;

    location / {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }
}
```

Enable the configuration:

```bash
sudo ln -s /etc/nginx/sites-available/react-app /etc/nginx/sites-enabled
sudo nginx -t
sudo systemctl restart nginx
```

## 5. Deploy Application

On your local machine:

```bash
# Build the application
npm run build

# Transfer files to EC2 (Windows PowerShell)
scp -i "path\to\your-key.pem" -r .\dist\* ubuntu@your-ec2-ip:/home/ubuntu/react-app/
```

On EC2 instance:

```bash
# Navigate to app directory
cd /home/ubuntu/react-app

# Install dependencies
npm install

# Start the application with PM2
pm2 start npm --name "react-app" -- start
```

## 6. Setup Auto-restart

```bash
# Generate PM2 startup script
pm2 startup

# Save PM2 process list
pm2 save
```

## 7. SSL Configuration (Optional)

```bash
# Install Certbot
sudo apt install certbot python3-certbot-nginx

# Get SSL certificate
sudo certbot --nginx -d your_domain.com
```

## Monitoring and Maintenance

```bash
# Check application status
pm2 status

# View logs
pm2 logs react-app

# Monitor resources
pm2 monit

# Restart application
pm2 restart react-app

# Stop application
pm2 stop react-app
```

## Troubleshooting

1. If nginx shows 502 Bad Gateway:
   - Check if your application is running: `pm2 status`
   - Check nginx logs: `sudo tail -f /var/log/nginx/error.log`

2. If application won't start:
   - Check application logs: `pm2 logs`
   - Verify port availability: `sudo lsof -i :3000`

3. If SSL certificate fails:
   - Verify domain DNS settings
   - Check Certbot logs: `sudo certbot --logs`

## Security Best Practices

1. Keep system updated: `sudo apt update && sudo apt upgrade`
2. Configure UFW firewall:
```bash
sudo ufw allow ssh
sudo ufw allow http
sudo ufw allow https
sudo ufw enable
```
3. Regular security updates: `sudo unattended-upgrades`

## Backup

Set up regular backups of your application:

```bash
# Create backup script
sudo nano /etc/cron.daily/backup-app

# Add backup commands
#!/bin/bash
tar -czf /backup/react-app-$(date +%Y%m%d).tar.gz /home/ubuntu/react-app/
```

Make script executable:
```bash
sudo chmod +x /etc/cron.daily/backup-app
```