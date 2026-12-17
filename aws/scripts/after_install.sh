#!/bin/bash
# FOR TEACHING ONLY - CodeDeploy hook: AfterInstall. Not executed by this repo.
# Runs AFTER the new files were copied to the server.
set -e
echo "AfterInstall: setting permissions and (re)starting nginx"
chmod -R 755 /usr/share/nginx/html
systemctl enable nginx
systemctl restart nginx
