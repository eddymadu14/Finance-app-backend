
import { Worker } from 'bullmq';
import { transactionQueue } from '../queues/transactionQueue';
import { processTransaction } from '../services/transactionService';
import { config } from '../config';
import IORedis from 'ioredis';

const connection = new IORedis({
  host: config.redisHost,
  port: config.redisPort,
});

const worker = new Worker('transactionQueue', async job => {
  const { senderId, receiverId, amount } = job.data;
  return processTransaction(senderId, receiverId, amount);
}, { connection });

worker.on('completed', job => console.log(`Transaction ${job.id} completed`));
worker.on('failed', (job, err) => console.error(`Transaction ${job?.id} failed:`, err));

