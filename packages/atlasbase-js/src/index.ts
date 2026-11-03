import { AtlasBaseClient } from './client';

export function createClient(
  projectUrl: string,
  apiKey: string,
): AtlasBaseClient {
  return new AtlasBaseClient(projectUrl, apiKey);
}

export { AtlasBaseClient } from './client';
export { QueryBuilder, AtlasBaseDb } from './db';
export type { QueryResult } from './db';
export { AtlasBaseRealtime } from './realtime';
export type { RealtimeCallback } from './realtime';
export { AtlasBaseStorage } from './storage';
export { AtlasBaseAuth } from './auth';
