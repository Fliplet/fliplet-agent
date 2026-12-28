// PS-2491 load check: the modules every start needs must load on this Node version.
// Loads them in the order libs/agent-bootstrap.js does. An uncaught error exits non-zero.
// Usage: npm test
require('../libs/logger');
require('../libs/agent-runner');

console.log(`OK: the agent loads on Node.js ${process.version}`);
