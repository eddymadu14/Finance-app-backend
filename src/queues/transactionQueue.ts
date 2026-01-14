
import { Queue } from 'bullmq';
import { config } from '../config';
import IORedis from 'ioredis';

const connection = new IORedis({
  host: config.redisHost,
  port: config.redisPort,
});

export const transactionQueue = new Queue('transactionQueue', { connection });
