# ============================================
# СТЕЙДЖ 1: Сборка зависимостей
# ============================================
FROM node:20-alpine AS build-stage

WORKDIR /app

# Копируем package.json
COPY package*.json ./

# Очищаем кэш npm и устанавливаем зависимости
RUN npm cache clean --force && \
    npm install

# Копируем исходный код
COPY . .

# Собираем приложение
RUN npm run build

# ============================================
# СТЕЙДЖ 2: Продакшн с Nginx
# ============================================
FROM nginx:stable-alpine AS production-stage

# Копируем собранные файлы
COPY --from=build-stage /app/dist /usr/share/nginx/html

# Копируем конфигурацию Nginx
COPY nginx.conf /etc/nginx/conf.d/default.conf

# Проверяем, что файлы скопировались
RUN ls -la /usr/share/nginx/html

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]