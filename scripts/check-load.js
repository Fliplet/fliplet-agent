// PS-2491 load check: the modules every start needs must load on this Node version.
// Loads them in the order libs/agent-bootstrap.js does. An uncaught error exits non-zero.
// Usage: npm test
require('../libs/logger');
require('../libs/agent-runner');

// sp-request must stay lazy: on an old install its dependencies crash on Node.js 25+.
const eager = Object.keys(require.cache).find((file) => /[\\/]node_modules[\\/]sp-request[\\/]/.test(file));

if (eager) {
  console.error(`FAIL: libs/agent-runner loads sp-request at start (${eager}). Require it only where SharePoint is used.`);
  process.exit(1);
}

console.log(`OK: the agent loads on Node.js ${process.version}`);
