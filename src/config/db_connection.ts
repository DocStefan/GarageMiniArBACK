import { Pool } from 'pg';

import 'dotenv/config';

const ca = process.env.DBCERT?.replace(/\\n/g, '\n');

if (!ca) {
  throw new Error('DBCERT environment variable is missing');
}

const pool = new Pool({
  connectionString: process.env.SUPABASE_URL,

  ssl: {
    ca,
    rejectUnauthorized: true,
  },
});

pool.query('SELECT NOW()')
  .then((result) => {
    console.log('SUPABASE CONNECTION OK:', result.rows);
  })
  .catch((error) => {
    console.error('SUPABASE CONNECTION ERROR:', error);
  });

export default pool;

// Antigua config de la db, dev

// import { Pool } from 'pg';

// import fs from 'node:fs';
// import path from 'node:path';

// import 'dotenv/config';
// import { env } from 'node:process';

// const ca = fs.readFileSync(
//   path.join(process.cwd(), 'src', 'config', 'certs', 'prod-ca-2021.crt'),
//   'utf8'
// );

// const pool = new Pool({
//   connectionString: process.env.SUPABASE_URL,

//   ssl: {
//     ca,
//     rejectUnauthorized: true,
//   },
// });

// export default pool;