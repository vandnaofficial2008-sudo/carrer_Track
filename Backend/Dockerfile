FROM node:20-alpine

WORKDIR /backend

COPY package*.json ./

RUN npm install

COPY . .

CMD ["npx", "nodemon", "server.js"]