
import { Worker, Queue } from 'bullmq';
import { config } from '../config';
import IORedis from 'ioredis';

const connection = new IORedis({
  host: config.redisHost,
  port: config.redisPort,
});

// Example: recurring payout jobs
const recurringQueue = new Queue('recurringQueue', { connection });

const worker = new Worker('recurringQueue', async job => {
  console.log('Running recurring job:', job.id);
  // Implement your recurring logic here
}, { connection });

worker.on('completed', job => console.log(`Recurring Job ${job.id} completed`));
worker.on('failed', (job, err) => console.error(`Recurring Job ${job?.id} failed:`, err));

