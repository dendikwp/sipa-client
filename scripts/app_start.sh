#!/bin/bash
pm2 delete sipa2.0
pm2 start "npm start" --name sipa2.0
