import { ConfigService } from '@nestjs/config';
import { loadFirebaseConfig } from './firebase.config.js';

describe('loadFirebaseConfig', () => {
  it('loads required variables and normalizes escaped newlines in privateKey', () => {
    const configService = new ConfigService({
      FIREBASE_PROJECT_ID: 'movi-dev',
      FIREBASE_CLIENT_EMAIL: 'admin@movi-dev.iam.gserviceaccount.com',
      FIREBASE_PRIVATE_KEY: 'line1\\nline2\\nline3',
      FIREBASE_STORAGE_BUCKET: 'movi-dev.firebasestorage.app',
    });

    const config = loadFirebaseConfig(configService);

    expect(config).toEqual({
      projectId: 'movi-dev',
      clientEmail: 'admin@movi-dev.iam.gserviceaccount.com',
      privateKey: 'line1\nline2\nline3',
      storageBucket: 'movi-dev.firebasestorage.app',
    });
  });

  it('throws an explicit error when a required variable is missing', () => {
    const configService = new ConfigService({
      FIREBASE_PROJECT_ID: 'movi-dev',
    });

    expect(() => loadFirebaseConfig(configService)).toThrow(
      'Missing required environment variable: FIREBASE_CLIENT_EMAIL',
    );
  });
});
