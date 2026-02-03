# Proyecto Ajedrez Online

Aplicación web de ajedrez en tiempo real que permite a los usuarios jugar partidas multijugador online con comunicación en tiempo real.
El proyecto completo ha sido desarrollado desde 0 y se ha hecho uso de los servidores proporcionados por la Universidad de Sevilla
para el despliegue del servicio.

## Descripción

Este proyecto implementa una plataforma de ajedrez online completa con funcionalidades de juego multijugador en tiempo real. La aplicación está construida con una arquitectura cliente-servidor, utilizando tecnologías modernas web para proporcionar una experiencia de juego fluida e interactiva.

## Características

- 🎮 Juego de ajedrez multijugador en tiempo real
- 🔄 Comunicación bidireccional mediante WebSockets
- 🎨 Interfaz de usuario interactiva y responsive
- ⚡ Sistema de turnos y validación de movimientos
- 📊 Visualización del tablero en tiempo real
- 🐳 Despliegue simplificado con Docker

## Arquitectura

El proyecto está dividido en dos componentes principales:

```
proyecto-ajedrez-online/
├── client/          # Aplicación frontend
├── server/          # Servidor backend
└── docker-compose.yml
```

### Frontend (Client)
- Interfaz de usuario para el tablero de ajedrez
- Gestión de interacción con las piezas
- Comunicación con el servidor vía WebSockets

### Backend (Server)
- Lógica del juego de ajedrez
- Gestión de salas y partidas
- Validación de movimientos
- Sincronización entre jugadores

## Instalación

### Requisitos Previos

- [Docker](https://www.docker.com/) y Docker Compose instalados en tu sistema
- Git para clonar el repositorio

### Instalación con Docker (Recomendado)

1. Clona el repositorio:
```bash
git clone https://github.com/OnesimoMorillo/proyecto-ajedrez-online.git
cd proyecto-ajedrez-online
```

2. Inicia la aplicación con Docker Compose:
```bash
docker-compose up -d
```

3. Accede a la aplicación en tu navegador:
```
http://localhost:3000
```

### Instalación Manual

#### Servidor

1. Navega a la carpeta del servidor:
```bash
cd server
```

2. Instala las dependencias:
```bash
npm install
```

3. Inicia el servidor:
```bash
npm start
```

#### Cliente

1. Navega a la carpeta del cliente:
```bash
cd client
```

2. Instala las dependencias:
```bash
npm install
```

3. Inicia la aplicación cliente:
```bash
npm start
```

## Uso

1. Abre la aplicación en tu navegador
2. Espera a que otro jugador se conecte o comparte el enlace con un amigo
3. El jugador con piezas blancas comienza la partida
4. Haz clic en una pieza para seleccionarla y luego en la casilla de destino
5. Turna con tu oponente hasta finalizar la partida

## Tecnologías Utilizadas

### Frontend
- HTML5
- CSS3
- JavaScript
- WebSocket Client

### Backend
- Node.js
- Express.js
- Socket.IO / WebSockets
- Lógica de ajedrez

### DevOps
- Docker
- Docker Compose
