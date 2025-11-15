const makeWASocket = require("@whiskeysockets/baileys").default;
const { useMultiFileAuthState } = require("@whiskeysockets/baileys");

async function startBot() {
    const { state, saveCreds } = await useMultiFileAuthState("./auth");

    const sock = makeWASocket({
        auth: state,
        printQRInTerminal: true
    });

    sock.ev.on("creds.update", saveCreds);

    sock.ev.on("messages.upsert", async ({ messages }) => {
        const msg = messages[0];
        const text = msg.message?.conversation;

        if (!text) return;

        console.log("Mensaje recibido:", text);

        // 🟣 Mensaje HUMANO, divertido, natural
        const respuesta = `
¡Holaaa! 👋😄  
Qué gusto saludarte. Estoy por acá organizando perfumes y splash y justo vi tu mensaje 🙌

Cuéntame, ¿qué aroma estás buscando hoy?  
¿Algo dulcecito, fresco, árabe intenso, elegante… o vienes a que te recomiende lo más rico que tengo? 😏🔥
`;

        await sock.sendMessage(msg.key.remoteJid, { text: respuesta });
    });
}

startBot();