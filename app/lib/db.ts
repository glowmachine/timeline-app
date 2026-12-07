import postgres from 'postgres';

const sql = postgres(process.env.POSTGRES_URL!, {
    ssl: 'require',
    prepare: false, //disabled for Neon pooling
});

export default sql;