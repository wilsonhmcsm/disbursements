import { Hono } from 'hono'
import { sql } from 'bun'

const app = new Hono()

app.get('/', (c) => c.html('<h1>Cash Disbursements Journal</h1>'))

export default app