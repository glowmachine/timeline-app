import sql from '@/app/lib/db';
import { TransactionSql } from 'postgres';

async function dropDatabase(tx: TransactionSql) {
    await tx`DROP SCHEMA public CASCADE`;
    await tx`CREATE SCHEMA public`;
}

sql.begin((tx) => dropDatabase(tx))
    .then(() => console.log('Drop database: success'))
    .catch((error) => {
        console.error(`Drop database: error ${error}`);
        process.exitCode = 1;
    })
    .finally(() => sql.end());