import "dotenv/config";
import { REST, Routes } from "discord.js";
import { commands } from "./commands.js";

if (!process.env.DISCORD_TOKEN) throw new Error("Missing DISCORD_TOKEN");
if (!process.env.DISCORD_CLIENT_ID) throw new Error("Missing DISCORD_CLIENT_ID");
if (!process.env.DISCORD_GUILD_ID) throw new Error("Missing DISCORD_GUILD_ID");

console.log(`Deploying ${commands.length} commands...`);

if (commands.length > 100) {
  console.error(`Too many Discord commands: ${commands.length}/100`);
  process.exit(1);
}

const rest = new REST({ version: "10" }).setToken(process.env.DISCORD_TOKEN);

try {
  await rest.put(
    Routes.applicationGuildCommands(
      process.env.DISCORD_CLIENT_ID,
      process.env.DISCORD_GUILD_ID
    ),
    { body: commands }
  );
  console.log(`Commands deployed successfully: ${commands.length}/100`);
} catch (error) {
  console.error(
    "Command deployment failed:",
    error?.code ?? error?.status ?? "unknown",
    error?.message ?? String(error)
  );
  process.exit(1);
}
