FROM node:22-alpine
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci --omit=dev
COPY server.js ./
COPY models ./models
EXPOSE 5000
ENV PORT=5000
CMD ["npm", "start"]
