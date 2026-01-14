
export const sleep = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

export const generateRandomId = () => Math.random().toString(36).substring(2, 10);

