import {
  MySqlContainer,
  type StartedMySqlContainer,
} from '@testcontainers/mysql';
import { execSync } from 'child_process';

// 👇 1
declare global {
  var mySQLContainer: StartedMySqlContainer;
}

export default async () => {
  console.log('🚢 Pulling and starting MySQL container');
  const container = await new MySqlContainer('mysql:8.0').start(); // 👈 2
  process.env.DATABASE_URL = container.getConnectionUri(); // 👈 3
  globalThis.mySQLContainer = container; // 👈 4
  console.log('✅ MySQL container started');

  console.log('⏳ Running migrations...');

  // 👇 5
  execSync('pnpm db:migrate')

  console.log('✅ Migrations completed!');
};
