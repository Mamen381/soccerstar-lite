import Fastify from 'fastify';
import fastifyCors from 'fastify-cors';
import { createServer } from 'http';
import { Server as IOServer } from 'socket.io';

const fastify = Fastify({ logger: true });
fastify.register(fastifyCors, { origin: '*' });

fastify.get('/hello', async (req, reply) => {
  const name = (req.query.name || 'Convidado');
  return { message: `Bem-vindo, ${name}!` };
});

fastify.post('/train', async (req, reply) => {
  // Mock: always +1 to 'shot'
  return { delta: 1 };
});

// Create HTTP server & bind Socket.IO
const httpServer = createServer(fastify);

const io = new IOServer(httpServer, { cors: { origin: '*' } });

io.on('connection', (socket) => {
  fastify.log.info('socket connected ' + socket.id);
  socket.on('join', (room) => socket.join(room));
  socket.on('msg', (payload) => {
    // Echo to room
    const { room, text } = payload || {};
    io.to(room || 'lobby').emit('msg', { from: socket.id, text: text || '' });
  });
});

const port = process.env.PORT || 3000;
httpServer.listen(port, '0.0.0.0', () => {
  console.log('API + WS on :' + port);
});
