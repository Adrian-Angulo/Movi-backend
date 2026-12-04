import { Injectable, Logger, type OnModuleInit } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { cert, getApp, getApps, initializeApp, type App } from 'firebase-admin/app';
import { getAuth, type Auth } from 'firebase-admin/auth';
import { getFirestore, type Firestore } from 'firebase-admin/firestore';
import { getStorage, type Storage } from 'firebase-admin/storage';
import { loadFirebaseConfig } from './firebase.config.js';

@Injectable()
export class FirebaseService implements OnModuleInit {
  private readonly logger = new Logger(FirebaseService.name);
  private firebaseApp!: App;

  constructor(private readonly configService: ConfigService) {}

  onModuleInit(): void {
    this.firebaseApp = this.resolveOrInitializeApp();
  }

  get app(): App {
    return this.firebaseApp;
  }

  get auth(): Auth {
    return getAuth(this.firebaseApp);
  }

  get firestore(): Firestore {
    return getFirestore(this.firebaseApp);
  }

  get storage(): Storage {
    return getStorage(this.firebaseApp);
  }

  private resolveOrInitializeApp(): App {
    if (getApps().length > 0) {
      return getApp();
    }

    const config = loadFirebaseConfig(this.configService);
    const app = initializeApp({
      credential: cert({
        projectId: config.projectId,
        clientEmail: config.clientEmail,
        privateKey: config.privateKey,
      }),
      ...(config.storageBucket ? { storageBucket: config.storageBucket } : {}),
    });

    this.logger.log(`Firebase Admin initialized for project "${config.projectId}"`);
    return app;
  }
}
