import { Hono } from 'hono'
import { sql } from 'bun'

const app = new Hono()

const layout = (body) => `
  <!DOCTYPE html>
  <html>
    <head>
      <title>Cash Disbursements Journal</title>
    </head>
    <body>
      <h1>Cash Disbursements Journal</h1>
      <p><a href="https://db-sales-gamma.vercel.app" style="color: yellow">Daily Sales Register</a></p>
      ${body}
    </body>
  </html>
`

app.get('/', (c) => c.html(layout('')))

export default app