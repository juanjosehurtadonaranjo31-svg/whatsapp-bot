# 📱 Instalación Completa en Termux (Android)

## 🏧 Paso a Paso

### 1️⃣ Preparar Termux

```bash
# Actualizar paquetes
pkg update && pkg upgrade -y

# Instalar herramientas necesarias
pkg install git nodejs -y
```

### 2️⃣ Descargar el Proyecto

```bash
# Opción A: Clonar con Git
git clone https://github.com/juanjosehurtadonaranjo31-svg/WhatsApp-bot
cd WhatsApp-bot

# Opción B: Descargar ZIP manualmente
# 1. Descarga el ZIP desde GitHub
# 2. Mueve a Termux
# 3. Descomprime
unzip WhatsApp-bot.zip
cd WhatsApp-bot
```

### 3️⃣ Instalar Dependencias

```bash
npm install
```

### 4️⃣ Ejecutar el Bot

```bash
node index.js
```

## 📱 Escanear Código QR

1. El bot te mostrará un código QR en la terminal
2. Abre **WhatsApp** en tu móvil
3. Ve a **Configuración** → **Dispositivos vinculados**
4. Toca **Vincular un dispositivo**
5. Escanea el código QR con la cámara
6. ¡Listo! El bot quedará conectado

## 🔄 Mantener el Bot Activo 24/7

### Opción 1: Usar `tmux` (Recomendado)

```bash
# Instalar tmux
pkg install tmux -y

# Crear una sesión
tmux new-session -d -s bot "cd ~/WhatsApp-bot && node index.js"

# Ver sesiones activas
tmux list-sessions

# Reconectar
tmux attach-session -t bot

# Salir sin cerrar (Ctrl + B + D)
```

### Opción 2: Usar `nohup`

```bash
cd ~/WhatsApp-bot
nohup node index.js > bot.log 2>&1 &

# Ver logs
tail -f bot.log
```

### Opción 3: Script de Inicio Automático

Crea un archivo `start.sh`:

```bash
#!/bin/bash
cd ~/WhatsApp-bot
node index.js
```

Dale permisos:
```bash
chmod +x start.sh
```

## ⚙️ Personalizar el Mensaje

Edita `config.js`:

```javascript
export const CONFIG = {
  mensaje: `Tu mensaje personalizado aquí`,
  responderGrupos: false,
  delay: 1000
};
```

## 🐛 Solucionar Problemas

### Error: "Cannot find module '@whiskeysockets/baileys'"

```bash
# Reinstalar dependencias
rm -rf node_modules package-lock.json
npm install
```

### El bot no responde

```bash
# Verificar que WhatsApp Web esté sincronizado
# 1. Abre WhatsApp en tu móvil
# 2. Verifica que el dispositivo vinculado muestre conectado
# 3. Reinicia el bot
```

### Código QR vencido

```bash
# Elimina la sesión anterior
rm -rf sessions/

# Ejecuta nuevamente
node index.js
```

## 📋 Comandos Útiles Termux

```bash
# Ver procesos activos
ps aux | grep node

# Matar proceso
kill -9 PID

# Ver espacio disponible
df -h

# Ver uso de memoria
free -h

# Cambiar permisos Termux
termux-setup-storage
```

## ⚡ Tips para Mantener el Bot Activo

1. **Configura Termux para que no hiberne**: Configuración → Comportamiento → Espera activa
2. **Mantén el dispositivo enchufado** mientras esté activo
3. **Reinicia Termux periódicamente** (si falla después de mucho tiempo)
4. **Usa tmux** para ejecutar en background
5. **Mantén WhatsApp abierto** en tu móvil

## 🚨 IMPORTANTE

⚠️ **WhatsApp podría banear tu cuenta si:**
- Respondes a grupos masivamente
- El bot envía demasiados mensajes
- Usas palabras spam

✅ **Mejor práctica:**
- Responde solo en privado (está habilitado por defecto)
- Usa un delay realista (1-2 segundos)
- Personaliza el mensaje naturalmente
- No abuses del bot
