require('dotenv').config();
const { REST, Routes, SlashCommandBuilder } = require('discord.js');

const commands = [
  new SlashCommandBuilder()
    .setName('complain')
    .setDescription('Make a complaint')
    .addUserOption(option =>
      option
        .setName('target')
        .setDescription('Who is the complaint about?')
        .setRequired(true)
    )
    .addStringOption(option =>
      option
        .setName('complaint')
        .setDescription('What is your complain?')
        .setRequired(true)
    )
    .addStringOption(option =>
      option
        .setName('solution')
        .setDescription('Solution')
        .setRequired(true)
    )
    .toJSON(),
];

const rest = new REST({ version: '10' }).setToken(process.env.TOKEN);

(async () => {
  try {
    console.log('Registering commands...');

    await rest.put(
      Routes.applicationGuildCommands(
        process.env.CLIENT_ID,
        process.env.GUILD_ID
      ),
      { body: commands }
    );

    console.log('Commands registered.');
  } catch (error) {
    console.error(error);
  }
})();
