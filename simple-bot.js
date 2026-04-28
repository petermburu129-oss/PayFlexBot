// Simple bot for PayFlex - 100% free, runs on Replit

const { Telegraf } = require('telegraf');

// Your bot token from BotFather
const BOT_TOKEN = 'YOUR_BOT_TOKEN_HERE'; // <-- PUT YOUR TOKEN HERE

// Your Netlify URL (you'll get this after deploying)
const APP_URL = 'YOUR_NETLIFY_URL_HERE'; // <-- WILL UPDATE AFTER DEPLOY

const bot = new Telegraf(BOT_TOKEN);

// Welcome message with the app button
bot.command('start', (ctx) => {
    const userName = ctx.from.first_name;
    
    ctx.replyWithMarkdown(
        `🎉 *Welcome to PayFlex, ${userName}!* 🎉\n\n` +
        `💰 *Earn real money:*\n` +
        `• Watch ads: $0.05 each (max 10/day)\n` +
        `• Daily tasks: $0.10 each (15 tasks)\n` +
        `• Refer friends: $0.50 each\n\n` +
        `💸 *Minimum withdrawal: $5*\n\n` +
        `👇 *Click the button below to start earning!*`,
        {
            reply_markup: {
                inline_keyboard: [
                    [{ text: '🚀 Open PayFlex App', web_app: { url: APP_URL } }],
                    [{ text: '📢 Join Telegram Channel', url: 'https://t.me/+TCJNKW2sFFc2YWY0' }],
                    [{ text: '▶️ Subscribe YouTube', url: 'https://www.youtube.com/@hummingbirdtvke2255' }]
                ]
            }
        }
    );
});

// Check balance command
bot.command('balance', (ctx) => {
    ctx.reply(
        `💰 *Your Balance*\n\n` +
        `Current balance: $0.00\n` +
        `Minimum withdrawal: $5.00\n\n` +
        `Open the app to check your actual balance and start earning!`,
        { parse_mode: 'Markdown' }
    );
});

// Help command
bot.command('help', (ctx) => {
    ctx.reply(
        `❓ *How to use PayFlex*\n\n` +
        `1️⃣ Click "Open PayFlex App"\n` +
        `2️⃣ Watch ads and complete daily tasks\n` +
        `3️⃣ Invite friends using your referral link\n` +
        `4️⃣ Withdraw when you reach $5\n\n` +
        `*Processing time:* 24-48 hours\n` +
        `*Support:* @YourSupportUsername\n` +
        `*Channel:* https://t.me/+TCJNKW2sFFc2YWY0`,
        { parse_mode: 'Markdown' }
    );
});

// Start the bot
bot.launch()
    .then(() => console.log('✅ Bot is running!'))
    .catch(err => console.error('Bot error:', err));

// Graceful stop
process.once('SIGINT', () => bot.stop('SIGINT'));
process.once('SIGTERM', () => bot.stop('SIGTERM'));