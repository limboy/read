module.exports = {
  apps: [
    {
      name: 'read',
      script: './dist/server/entry.mjs',
      instances: 'max',
      exec_mode: 'cluster',
      env: {
        PORT: 8077,
        NODE_ENV: 'production',
      },
    },
  ],
};
