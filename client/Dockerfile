# ETAPA 1: Construcción (Build)
FROM node:18-alpine as build

WORKDIR /app

COPY package*.json ./
RUN npm install

COPY . .
# Construimos la app para producción (crea la carpeta dist)
RUN npm run build

# ETAPA 2: Servidor Web (Nginx)
FROM nginx:alpine

# Copiamos la configuración personalizada de Nginx (la crearemos en el siguiente paso)
COPY nginx.conf /etc/nginx/conf.d/default.conf

# Copiamos los archivos construidos en la etapa anterior a la carpeta pública de Nginx
COPY --from=build /app/dist /usr/share/nginx/html

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]