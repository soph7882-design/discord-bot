require('dotenv').config();
const {
  Client,
  GatewayIntentBits,
  EmbedBuilder,
} = require('discord.js');

const client = new Client({
  intents: [GatewayIntentBits.Guilds],
});

client.once('ready', () => {
  console.log(`Logged in as ${client.user.tag}`);
});

client.on('interactionCreate', async (interaction) => {
  if (!interaction.isChatInputCommand()) return;

  if (interaction.commandName === 'complain') {

    const target = interaction.options.getUser('target');
    const complaint = interaction.options.getString('complaint');
    const solution = interaction.options.getString('solution');

    const embed = new EmbedBuilder()
      .setTitle('Complaint')
      .addFields(
        {
          name: 'What is your complain?',
          value: complaint,
        },
        {
          name: 'Solution',
          value: solution,
        }
      );

    await interaction.reply({
      content: `<@${interaction.user.id}> is making a complain about <@${target.id}>! don't argue about it.`,
      embeds: [embed],
    });
  }
});

client.login(process.env.TOKEN);
