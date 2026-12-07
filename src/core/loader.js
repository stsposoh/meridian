const CONCURRENCY = 6;

const queue = [];
const pending = new Map();
let active = 0;

function next() {
  while (active < CONCURRENCY && queue.length) {
    queue.sort((a, b) => a.priority - b.priority);
    const job = queue.shift();
    active += 1;
    const img = new Image();
    img.decoding = 'async';
    img.src = job.src;
    img
      .decode()
      .then(() => job.resolve(img), job.reject)
      .finally(() => {
        active -= 1;
        pending.delete(job.src);
        next();
      });
  }
}

// Lower priority number loads first. Only in-flight requests are deduplicated: no cache, so callers own memory.
export function loadImage(src, priority = 0) {
  if (pending.has(src)) return pending.get(src);
  const promise = new Promise((resolve, reject) => {
    queue.push({ src, priority, resolve, reject });
  });
  pending.set(src, promise);
  next();
  return promise;
}

export function preload(srcs, priority = 0) {
  return Promise.allSettled(srcs.map((src) => loadImage(src, priority)));
}
