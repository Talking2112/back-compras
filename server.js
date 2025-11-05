import Fastify from 'fastify'
import pkg from 'pg'

const {Pool} = pkg

const pool = new Pool(
    {
        user:'local',
        host: 'localhost',
        database: 'compras',
        password:'12345',
        PORT: 5432
    }
)

const sever = Fastify()

    sever.get('/compras', (req, reply) => {
        return 
    })

    sever.post('/compras', (req, reply) => {
        const body = req.body

        return {response: body}
    })
    sever.listen({
        port: 3333
    })