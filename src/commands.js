import { InlineKeyboard } from "grammy";

export function registerCommands(bot) {
  bot.command("start", async (ctx) => {
    await ctx.reply("স্বাগতম! 👻  ভিডিও দেখতে চাও?", {
      reply_markup: new InlineKeyboard().url(
        "🎬 ভিডিও দেখাও",
        "https://t.me/mhedizone"
      ),
    });
  });

  bot.command("help", (ctx) =>
    ctx.reply("/start - ভিডিও দেখো")
  );
}
