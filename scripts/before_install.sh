#!/bin/bash

cd /var/www/sipa2.0-clientapp

# install node and npm
#yum clean all
curl -sL https://rpm.nodesource.com/setup_14.x | sudo -E bash -
sudo apt-get install nodejs -y