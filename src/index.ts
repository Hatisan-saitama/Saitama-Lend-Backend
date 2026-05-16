import Fastify from 'fastify';
import { Horizon } from '@stellar/stellar-sdk';

const server = Fastify({ logger: true });

// Dummy horizon server connection for Stellar
const serverStellar = new Horizon.Server("https://horizon-testnet.stellar.org");

server.get('/', async (request, reply) => {
  return { message: 'Welcome to the Saitama-Lend API!' };
});

server.get('/health', async (request, reply) => {
  return { status: 'ok', project: 'Saitama-Lend', author: 'AlAfiz' };
});

server.get('/liquidations', async (request, reply) => {
  // Logic to track undercollateralized positions
  return {
    undercollateralized: [
      { user: 'GBXXX...', ratio: 1.1, liquidatable: true }
    ]
  };
});

server.get('/oracle/rates', async (request, reply) => {
  return {
    borrowRate: 0.05,
    supplyRate: 0.02
  };
});

const start = async () => {
  try {
    await server.listen({ port: 8080 });
    console.log('Saitama-Lend backend listening on port 8080');
  } catch (err) {
    server.log.error(err);
    process.exit(1);
  }
};

start();
