# 1. Usamos una imagen base ligera de Node.js
FROM node:18-alpine

# 2. Creamos la carpeta de trabajo dentro del contenedor
WORKDIR /app

# 3. Copiamos los archivos de dependencias primero (para aprovechar la caché de Docker)
COPY package*.json ./

# 4. Instalamos las dependencias
RUN npm install

# 5. Copiamos el resto del código fuente
COPY . .

# 6. Exponemos el puerto que usa el servidor
EXPOSE 3000

# 7. Comando para iniciar el servidor
CMD ["npm", "start"]