FROM node:18-alpine

WORKDIR /app

# Copiar manifiestos de dependencias
COPY package*.json ./

# Instalar dependencias
RUN npm ci

# Copiar código fuente
COPY . .

# Variables de entorno y build de producción
ARG VITE_API_REST_URL=http://localhost:8080
ENV VITE_API_REST_URL=${VITE_API_REST_URL}

RUN npm run build

# Exponer el puerto de preview del frontend
EXPOSE 5173

# Servir la versión compilada de producción con Vite Preview
CMD ["npm", "run", "preview"]
