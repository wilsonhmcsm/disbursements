import { Hono } from 'hono'
import { sql } from 'bun'

const app = new Hono()

const layout = (body) => `
  <!DOCTYPE html>
  <html>
    <head>
      <title>Cash Disbursements Journal</title>
      <style>
        body {
          background-color: black;
          color: yellow;
          font-family: Arial, sans-serif;
          padding: 2rem;
        }
        table {
          border-collapse: collapse;
          margin-top: 1rem;
        }
        th, td {
          border: 1px solid yellow;
          padding: 0.5rem 1rem;
          text-align: left;
        }
        button {
          background-color: black;
          color: yellow;
          border: 1px solid yellow;
          padding: 0.25rem 0.75rem;
          cursor: pointer;
        }
      </style>
    </head>
    <body>
      <h1>Cash Disbursements Journal</h1>
      <p><a href="https://db-sales-gamma.vercel.app" style="color: yellow">Daily Sales Register</a></p>
      ${body}
    </body>
  </html>
`

app.get('/', async (c) => {
  return c.html(layout(`
    <form method="post" action="/add">
      <input type="number" name="disb_id" min="1" placeholder="check no." required />
      <input type="date" name="disb_date" required />
      <input type="number" name="amount" step="0.01" min="0.01"
             placeholder="amount" required />
      <button>add</button>
    </form>
  `))
})
export default app