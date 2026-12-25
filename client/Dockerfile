FROM node:22-alpine

WORKDIR /app

COPY package*.json ./
RUN npm ci

# 1st . means we are moving src file to secont dote means app

COPY . .   