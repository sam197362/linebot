import axios from 'axios'
import fs from 'node:fs'
import template from '../templates/stock.js'

export default async (event) => {
  try {
    const stockCode = event.message.text.split(' ')[1]
    console.log(stockCode)
    console.log('Call API:','https://openapi.twse.com.tw/v1/exchangeReport/STOCK_DAY_AVG_ALL')

    const { data } = await axios.get(
      'https://openapi.twse.com.tw/v1/exchangeReport/STOCK_DAY_AVG_ALL',
    )
    const stockData = data.find((value) => {
      return value.Code === stockCode
    })

    console.log(stockData, stockData.Name)

    // 股票卡片
    const card = template()
    card.body.contents[0].text = stockData.Name
    card.body.contents[1].contents[0].contents[1].text =
      stockData.Date.substring(0, 3) +
      '/' +
      stockData.Date.substring(3, 5) +
      '/' +
      stockData.Date.substring(5, 7)
    card.body.contents[1].contents[1].contents[1].text = stockData.ClosingPrice
    card.body.contents[1].contents[2].contents[1].text = stockData.MonthlyAveragePrice

    const message = {
      type: 'flex',
      altText: '股價查詢結果',
      contents: {
        type: 'carousel',
        contents: [card],
      },
    }
    // console.log(JSON.stringify(message, null, 2))
    const result = await event.reply(message)
    console.log(result)
    if (process.env.DEBUG && result.message) {
      fs.writeFileSync('./dump/stock.json', JSON.stringify(message, null, 2))
    }
  } catch (error) {
    console.log(error)
  }
}
