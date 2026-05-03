FROM node:20

WORKDIR /app

# COPY src/ .
# COPY controllers/ .
# COPY modals/ .
# COPY routes/ .
COPY package.json ./
COPY package-lock.json ./

RUN npm install --force

COPY . .

EXPOSE 5000

CMD ["npm", "run", "start"]