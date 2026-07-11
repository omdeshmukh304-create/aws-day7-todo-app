#!/bin/bash

cd /home/ec2-user/aws-day7-todo-app

nohup npm start > app.log 2>&1 &