#!/bin/bash
# FOR TEACHING ONLY - CodeDeploy hook: BeforeInstall. Not executed by this repo.
# Runs BEFORE the new files are copied to the server.
set -e
echo "BeforeInstall: installing nginx if missing and clearing old site files"
command -v nginx >/dev/null 2>&1 || yum install -y nginx
rm -rf /usr/share/nginx/html/*
