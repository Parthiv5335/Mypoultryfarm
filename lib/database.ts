// This file is a resolver for platform-specific database implementations.
// Metro bundler will automatically pick the correct file based on the platform.
// - On native (iOS/Android), it will import from 'database.native.ts'.
// - On web, it will import from 'database.web.ts'.

export * from './database.native';
