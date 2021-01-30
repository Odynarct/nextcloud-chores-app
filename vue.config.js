const NEXTCLOUD_URL = 'http://localhost:8000/';

module.exports = {
  filenameHashing: false,
  devServer: {
    proxy: {
      '^/(cron.php|index.php|remote.php|core|ocs)': {
        target: NEXTCLOUD_URL,
      },
      '^/': {
        target: NEXTCLOUD_URL,
        bypass: function(req, _res, _proxyOptions) {
          // we want to proxy everything EXCEPT the dynamic JS and CSS files,
          // those will be rewritten:
          //   e.g. from /apps/chores/js/app.js -> /js/app.js
          //
          // TODO: this probably needs to be extended to handle assets as well

          const ROUTE_RE = /^\/apps\/chores\/((?:js|css)\/.+)/;
          const match = req.originalUrl.match(ROUTE_RE);
          if (match) {
            const bypass = '/' + match[1];
            return bypass;
          }
          return null;
        },
      },
    },
  },
}
