const { app, env, pkg } = require('./app');
const port = process.env.PORT || 3000;

app.listen(port, () => {
  console.log(`${process.env.APP_NAME} v${pkg.version} listening on port ${port} (${env})`);
});
