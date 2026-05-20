// ===== CONFIGURACIÓN DEL BOT DE AUTORESPUESTA =====

export const CONFIG = {
  // Mensaje de autorespuesta
  mensaje: `👋 ¡Hola! En este momento estamos preparando pedidos o atendiendo en tienda, pero tu mensaje es muy importante para nosotros.

Déjanos tu consulta y te responderemos en unos minutos.

¡Gracias por tu paciencia! ✨`,

  // Configuración de respuestas
  responderGrupos: false,      // No responder en grupos
  responderChat: true,         // Responder en chats privados
  ignorarBots: true,           // No responder a otros bots
  ignorarMisMensajes: true,    // No responder a nuestros propios mensajes
  delay: 1000,                 // Delay en ms antes de responder (para parecer natural)

  // Palabras clave para ignorar (opcional)
  palabrasIgnoradas: [
    'bot',
    'automático',
    'mensaje automático'
  ]
};

export default CONFIG;
