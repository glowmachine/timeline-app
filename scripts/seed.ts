import sql from '@/app/lib/db';
import bcrypt from 'bcrypt';
import { posts, timelines, users } from '@/app/lib/placeholder-data';
import { TransactionSql } from 'postgres';

async function seedUsers(tx: TransactionSql) {
  await tx`
    CREATE TABLE IF NOT EXISTS users (
      id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
      date_created TIMESTAMPTZ NOT NULL DEFAULT NOW(),
      email TEXT NOT NULL UNIQUE,
      password TEXT NOT NULL,
      username TEXT NOT NULL
      )`;

  const insertedUsers = await Promise.all(
    users.map(async (user) => {
      const hashedPassword = await bcrypt.hash(user.password, 10);
      return tx`
        INSERT INTO users (
          id, 
          date_created, 
          email, 
          password, 
          username
        )
        VALUES (
          ${user.id},
          ${user.date_created},
          ${user.email},
          ${hashedPassword},
          ${user.username}
        )
        ON CONFLICT (id) DO NOTHING
      `;
    })
  );
  return insertedUsers;
}

async function seedTimelines(tx: TransactionSql) {
  await tx`
    CREATE TABLE IF NOT EXISTS timelines (
      id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
      user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      date_created TIMESTAMPTZ NOT NULL DEFAULT NOW(),
      title VARCHAR(255) NOT NULL,
      description TEXT NOT NULL,
      sort_order INT NOT NULL
      );
  `;

  const insertedTimelines = await Promise.all(
    timelines.map(
      (timeline) => tx`
        INSERT INTO timelines (
          id, 
          user_id, 
          date_created, 
          title, 
          description, 
          sort_order
        )
        VALUES (
          ${timeline.id}, 
          ${timeline.user_id}, 
          ${timeline.date_created}, 
          ${timeline.title}, 
          ${timeline.description}, 
          ${timeline.sort_order}
        )
        ON CONFLICT (id) DO NOTHING;
      `,
    ),
  );
  return insertedTimelines;
}

async function seedPosts(tx: TransactionSql) {
  await tx`
      CREATE TABLE IF NOT EXISTS posts (
        id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
        timeline_id UUID NOT NULL REFERENCES timelines(id) ON DELETE CASCADE,
        date_created TIMESTAMPTZ NOT NULL DEFAULT NOW(),
        date DATE NOT NULL DEFAULT NOW(),
        title VARCHAR(255) NOT NULL,
        body TEXT NOT NULL,
        link TEXT,
        sort_order INT
      )
  `;
  const insertedPosts = await Promise.all(
    posts.map(async (post) => {
      return tx`INSERT INTO posts (
        id,
        timeline_id,
        date_created,
        date,
        title,
        body,
        link,
        sort_order
      )
      VALUES (
        ${post.id},
        ${post.timeline_id},
        ${post.date_created},
        ${post.date},
        ${post.title},
        ${post.body},
        ${post.link ?? null},
        ${post.sort_order ?? null}
      )`;
    })
  );
  return insertedPosts;
}

async function seedDatabase() {
  await sql.begin(async (tx) => {
    await seedUsers(tx);
    await seedTimelines(tx);
    await seedPosts(tx);
  });
}

seedDatabase()
  .then(() => console.log('Seed database: success.'))
  .catch((error) => {
    console.error(`Seed database: error. ${error}`);
    process.exitCode = 1;
  })
  .finally(() => sql.end());