module.exports = {
  apps: [
    {
      name: "mission-control",
      script: "node_modules/.bin/next",
      args: "start -p 3100",
      cwd: __dirname,
      env: {
        NODE_ENV: "production",
      },
      max_restarts: 10,
      restart_delay: 3000,
      watch: false,
    },
  ],
};
