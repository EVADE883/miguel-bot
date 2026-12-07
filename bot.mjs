import mineflayer from "mineflayer";

const host = process.env.MC_HOST || "luckyplains789.mcsh.gg";
const port = Number(process.env.MC_PORT) || 25565;
const username = process.env.MC_USERNAME || "Miguel";
const auth = process.env.MC_AUTH || "offline";

let jumpTimer;
let jumpReleaseTimer;
let stopping = false;

function startBot() {
  if (stopping) return;

  const bot = mineflayer.createBot({
    host,
    port,
    username,
    auth,
    version: "1.21.11",
    hideErrors: false,
    logErrors: false,
  });

  const pulseJump = () => {
    if (!bot.entity || stopping) return;
    bot.setControlState("jump", true);
    clearTimeout(jumpReleaseTimer);
    jumpReleaseTimer = setTimeout(() => bot.setControlState("jump", false), 180);
  };

  bot.once("spawn", () => {
    console.log(`[${new Date().toISOString()}] Miguel joined ${host}`);
    pulseJump();
    jumpTimer = setInterval(pulseJump, 3000);
  });

  bot.on("error", (err) => console.error("Connection error:", err?.message));
  bot.on("kicked", (reason) => console.log("Kicked from server:", reason));

  bot.on("end", () => {
    clearInterval(jumpTimer);
    clearTimeout(jumpReleaseTimer);
    console.log("Disconnected. Reconnecting in 10 seconds...");
    if (!stopping) setTimeout(startBot, 10000);
  });
}

startBot();