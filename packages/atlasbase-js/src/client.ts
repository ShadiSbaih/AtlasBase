import { AtlasBaseDb } from './db';
import { AtlasBaseRealtime } from './realtime';
import { AtlasBaseStorage } from './storage';
import { AtlasBaseAuth } from './auth';

export class AtlasBaseClient {
  readonly db: AtlasBaseDb;
  readonly realtime: AtlasBaseRealtime;
  readonly storage: AtlasBaseStorage;
  readonly auth: AtlasBaseAuth;

  constructor(
    private projectUrl: string,
    private apiKey: string,
  ) {
    this.db = new AtlasBaseDb(projectUrl, apiKey);
    this.realtime = new AtlasBaseRealtime(projectUrl, apiKey);
    this.storage = new AtlasBaseStorage(projectUrl, apiKey);
    this.auth = new AtlasBaseAuth(projectUrl);
  }

  from<T = Record<string, unknown>>(table: string) {
    return this.db.from<T>(table);
  }
}
