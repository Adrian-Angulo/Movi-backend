import type { ConfigService } from '@nestjs/config';

export interface FirebaseConfig {
  readonly projectId: string;
  readonly clientEmail: string;
  readonly privateKey: string;
  readonly storageBucket?: string;
}

function getRequiredEnvVar(configService: ConfigService, key: string): string {
  const value = configService.get<string>(key)?.trim();
  if (!value) {
    throw new Error(`Missing required environment variable: ${key}`);
  }
  return value;
}

export function loadFirebaseConfig(configService: ConfigService): FirebaseConfig {
  const projectId = getRequiredEnvVar(configService, 'FIREBASE_PROJECT_ID');
  const clientEmail = getRequiredEnvVar(configService, 'FIREBASE_CLIENT_EMAIL');
  const rawPrivateKey = getRequiredEnvVar(configService, 'FIREBASE_PRIVATE_KEY');
  const storageBucket = configService.get<string>('FIREBASE_STORAGE_BUCKET')?.trim();

  return {
    projectId,
    clientEmail,
    // En archivos .env la clave privada suele venir con saltos de línea escapados (\n).
    privateKey: rawPrivateKey.replace(/\\n/g, '\n'),
    ...(storageBucket ? { storageBucket } : {}),
  };
}
