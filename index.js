import {
  Browsers,
  makeWASocket,
  makeCacheableSignalKeyStore,
  useMultiFileAuthState,
  fetchLatestBaileysVersion,
  DisconnectReason,
} from '@whiskeysockets/baileys';
import qrcode from 'qrcode-terminal';
import pino from 'pino';
import chalk from 'chalk';
import fs from 'fs';
import path from 'path';
import { CONFIG } from './config.js';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// ===== CONFIGURACIÓN DE LOGGING =====
const logger = pino({ level: 'silent' });

const log = {
  info: (msg) => console.log(chalk.blue('ℹ'), msg),
  success: (msg) => console.log(chalk.green('✓'), msg),
  warn: (msg) => console.log(chalk.yellow('⚠'), msg),
  error: (msg) => console.log(chalk.red('✗'), msg),
};

// ===== CREAR CARPETA DE SESIÓN =====
const sessionsDir = path.join(__dirname, 'sessions');
if (!fs.existsSync(sessionsDir)) {
  fs.mkdirSync(sessionsDir, { recursive: true });
  log.success('Carpeta de sesión creada');
}

// ===== INICIAR BOT =====
async function startBot() {
  const { state, saveCreds } = await useMultiFileAuthState(sessionsDir);
  const { version } = await fetchLatestBaileysVersion();

  const sock = makeWASocket({
    version,
    logger,
    browser: Browsers.ubuntu('Chrome'),
    printQRInTerminal: true,
    auth: {
      creds: state.creds,
      keys: makeCacheableSignalKeyStore(state.keys, logger),
    },
    markOnlineOnConnect: false,
    generateHighQualityLinkPreview: true,
    syncFullHistory: false,
    getMessage: async () => '',
    keepAliveIntervalMs: 45000,
  });

  // ===== GUARDAR CREDENCIALES =====
  sock.ev.on('creds.update', saveCreds);

  // ===== EVENTO DE CONEXIÓN =====
  sock.ev.on('connection.update', (update) => {
    const { qr, connection, lastDisconnect } = update;

    // Mostrar QR
    if (qr) {
      console.clear();
      log.warn('📱 Escanea este código QR con WhatsApp:');
      qrcode.generate(qr, { small: true });
    }

    // Estado de conexión
    if (connection === 'open') {
      log.success(`✨ Bot conectado correctamente!`);
      log.success(`🤖 Autorespuesta activada`);
      log.info(`📨 Responderé a todos los mensajes privados`);
    }

    if (connection === 'close') {
      const shouldReconnect =
        lastDisconnect?.error?.output?.statusCode !== DisconnectReason.loggedOut;

      if (shouldReconnect) {
        log.warn('🔄 Reconectando...');
        setTimeout(() => startBot(), 3000);
      } else {
        log.error('✗ Sesión cerrada. Escanea el QR nuevamente.');
      }
    }
  });

  // ===== PROCESAR MENSAJES =====
  sock.ev.on('messages.upsert', async (m) => {
    try {
      const msg = m.messages[0];

      if (!msg.message) return;
      if (msg.key.fromMe) return; // Ignorar nuestros propios mensajes
      if (msg.key.remoteJid === 'status@broadcast') return; // Ignorar estados

      // Extraer información del mensaje
      const isGroup = msg.key.remoteJid.endsWith('@g.us');
      const isBotMessage = msg.verifiedBizName || msg.pushName?.includes('Bot');
      const chatId = msg.key.remoteJid;

      // ===== LÓGICA DE RESPUESTA =====

      // No responder en grupos si está desactivado
      if (isGroup && !CONFIG.responderGrupos) {
        return;
      }

      // No responder a bots
      if (CONFIG.ignorarBots && isBotMessage) {
        log.warn(`🤖 Mensaje de bot ignorado: ${chatId}`);
        return;
      }

      // No responder a chats de grupo (solo privados)
      if (isGroup && !CONFIG.responderChat) {
        return;
      }

      // Esperar un poco para parecer natural
      await new Promise((resolve) => setTimeout(resolve, CONFIG.delay));

      // Enviar autorespuesta
      await sock.sendMessage(chatId, {
        text: CONFIG.mensaje,
      });

      log.success(`📤 Autorespuesta enviada a: ${msg.pushName || 'Usuario'}`);
    } catch (error) {
      log.error(`Error procesando mensaje: ${error.message}`);
    }
  });
}

// ===== MOSTRAR BANNER =====
function showBanner() {
  console.clear();
  console.log(
    chalk.cyan(`
╔══════════════════════════════════════════════════════╗
║     🤖 BOT DE AUTORESPUESTA WHATSAPP WEB 🤖      ║
║              Para Termux & Linux                  ║
╚══════════════════════════════════════════════════════╝
  `)
  );
  log.info('Iniciando bot...');
}

// ===== MANEJO DE ERRORES =====
process.on('uncaughtException', (err) => {
  log.error(`Error no capturado: ${err.message}`);
});

process.on('unhandledRejection', (reason) => {
  log.error(`Promesa rechazada: ${reason}`);
});

// ===== INICIAR APLICACIÓN =====
showBanner();
startBot();
