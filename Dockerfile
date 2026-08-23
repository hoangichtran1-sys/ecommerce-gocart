# Stage 1: Build app
FROM node:20-alpine AS builder

WORKDIR /app

COPY package*.json ./
COPY prisma ./prisma
RUN npm install

COPY . .
RUN npm run build

# Stage 2: Run (Node server)
FROM node:20-alpine AS runner

WORKDIR /app
ENV NODE_ENV=production

COPY package*.json ./
# Copy Prisma schema để postinstall không lỗi
COPY --from=builder /app/prisma ./prisma

RUN npm install --omit=dev

# Copy only necessary files
COPY --from=builder /app/.next ./.next
#COPY --from=builder /app/public ./public

EXPOSE 3000

CMD ["npm", "start"]
