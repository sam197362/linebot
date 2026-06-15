# 查詢股價 Line Bot

## 來源資料

資料取得來源： [臺灣證券交易所 OpenAPI 1.0](https://openapi.twse.com.tw/)
Base URL：https://openapi.twse.com.tw/v1
https://openapi.twse.com.tw/v1/exchangeReport/STOCK_DAY_AVG_ALL

Click [here](https://line.me/R/ti/p/%40379coqrj) to add the bot.

![preview](preview.jpg)

## Install

- Create a `.env` file and add the following settings.

  ```
    # Your linebot channel id
    CHANNEL_ID=""

    # Your linebot channel secret
    CHANNEL_SECRET=""

    # Your linebot channel token
    CHANNEL_ACCESS_TOKEN=""

    # Your linebot app listen port
    PORT=""

    # If "true", print detail axios error object
    ERROR="false"
  ```

- Run `npm install` to install dependencies.
- Run `npm start` to start your bot.

## Usage

- Add your bot as friend or invite it to your group
- You can use command `!stock <股票代號>` 去取得股票資訊
