import 'dotenv/config'
import linebot from 'linebot'
import commandStock from './commands/stock.js'

// import axios from 'axios'
// import { distance } from './distance.js'

const bot = linebot({
  channelId: process.env.CHANNEL_ID,
  channelSecret: process.env.CHANNEL_SECRET,
  channelAccessToken: process.env.CHANNEL_ACCESS_TOKEN,
})

bot.on('message', async (event) => {
  try {
    console.log(event)
    if (event.message.type === 'text') {
      // await event.reply(event.message.text)
      // 前6個字元=!stock
      if (event.message.text.slice(0, 6).toUpperCase() === '!STOCK') {
        commandStock(event)
      }
    }
  } catch (error) {
    console.log(error)
  }
})

bot.listen('/', process.env.PORT || 3000, () => {
  console.log('機器人啟動')
})
