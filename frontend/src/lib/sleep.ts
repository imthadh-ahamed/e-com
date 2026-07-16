export function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export function mockLatency(min = 250, max = 600): Promise<void> {
  return sleep(Math.floor(Math.random() * (max - min + 1)) + min);
}
