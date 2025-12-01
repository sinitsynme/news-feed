// todo move local user and pwd to envs
db.createUser({
  user: 'springuser',
  pwd: 'springpass',
  roles: [
    {
      role: 'readWrite',
      db: 'news_feed'
    }
  ]
});

db = db.getSiblingDB('news_feed');

// Create collections
db.createCollection('posts');