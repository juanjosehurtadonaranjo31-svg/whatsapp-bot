# 🤖 Bot de Autorespuesta WhatsApp Web

Bot automático para responder mensajes en WhatsApp Web usando Termux y Baileys.

## ✨ Características

- ✅ Conexión automática con código QR
- ✅ Responde automáticamente a mensajes privados
- ✅ Funciona 24/7 en Termux
- ✅ Sin requiere números de teléfono
- ✅ Fácil de configurar
- ✅ Personalizable

## 📋 Requisitos

- Termux instalado
- Node.js 14+
- npm o yarn
- Cuenta de WhatsApp activa

## 🚀 Instalación en Termux

```bash
# 1. Actualizar Termux
pkg update && pkg upgrade -y

# 2. Instalar Node.js
pkg install nodejs -y

# 3. Clonar o descargar el proyecto
git clone https://github.com/juanjosehurtadonaranjo31-svg/WhatsApp-bot
cd WhatsApp-bot

# 4. Instalar dependencias
npm install

# 5. Ejecutar el bot
node index.js
```

## 📖 Uso

1. Ejecuta `node index.js`
2. Se generará un código QR en la terminal
3. Abre WhatsApp en tu teléfono y escanea el código
4. El bot quedará conectado automáticamente
5. Responderá a todos los mensajes privados con el mensaje configurado

## ⚙️ Configuración

Edita el archivo `config.js` para personalizar:

```javascript
const CONFIG = {
  mensaje: '👋 ¡Hola! En este momento estamos preparando pedidos...',
  responderGrupos: false, // true para responder en grupos también
  ignorarBots: true // No responder a otros bots
};
```

## 📁 Estructura del Proyecto

```
WhatsApp-bot/
├── index.js          # Archivo principal
├── config.js         # Configuración
├── package.json      # Dependencias
├── sessions/         # Datos de sesión (auto-creado)
└── README.md         # Este archivo
```

## 🔧 Comandos Útiles en Termux

```bash
# Ejecutar en segundo plano
nohup node index.js > bot.log 2>&1 &

# Ver logs
tail -f bot.log

# Detener el bot
killall node

# Usar tmux (mejor opción)
pkg install tmux -y
tmux new-session -d -s bot "cd ~/WhatsApp-bot && node index.js"
```

## ⚠️ Notas Importantes

- No uses este bot para spam o de forma malintencionada
- Respeta los términos de servicio de WhatsApp
- Ten cuidado con la privacidad de los usuarios
- El bot responde SOLO a mensajes privados por defecto

## 📝 Licencia

MIT

## 👨‍💻 Autor

Creado por: LUCK
