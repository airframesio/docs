// Check the exact public files used by the site. Pass a generated YAML file
// as the first argument to check a release before making a docs PR.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const yaml = require('js-yaml');

const root = path.resolve(__dirname, '..');
const snapshot = fs.readFileSync(path.join(root, 'api/openapi.yaml'), 'utf8');
const download = fs.readFileSync(path.join(root, 'static/api/openapi.yaml'), 'utf8');
assert.ok(snapshot === download, 'The two OpenAPI files differ. Refresh both copies.');
if (process.argv[2]) {
  assert.ok(snapshot === fs.readFileSync(process.argv[2], 'utf8'),
    'The docs differ from the generated release. Refresh both copies.');
}

const spec = yaml.load(snapshot);
assert.match(spec.openapi, /^3\./);
const ids = new Set();
const operations = new Set();
const methods = new Set(['get', 'put', 'post', 'patch', 'delete', 'head', 'options', 'trace']);
for (const [route, item] of Object.entries(spec.paths)) {
  assert.ok(route.startsWith('/v1/'), 'Unexpected route ' + route);
  for (const [method, op] of Object.entries(item)) {
    if (!methods.has(method)) continue;
    const name = method.toUpperCase() + ' ' + route;
    operations.add(name);
    assert.ok(op.operationId && !ids.has(op.operationId), name + ' has a missing or duplicate operationId');
    ids.add(op.operationId);
    assert.ok(Object.keys(op.responses).some(code => /^2\d\d$/.test(code)), name + ' lacks a success response');
    const params = [...(item.parameters || []), ...(op.parameters || [])];
    for (const [, key] of route.matchAll(/\{([^}]+)\}/g)) {
      assert.ok(params.some(p => p.in === 'path' && p.name === key && p.required),
        name + ' lacks a required path parameter ' + key);
    }
  }
}
assert.ok(operations.size > 0, 'Empty API reference');
const seen = new Set();
function checkRefs(value) {
  if (!value || typeof value !== 'object' || seen.has(value)) return;
  seen.add(value);
  if (typeof value.$ref === 'string' && value.$ref.startsWith('#/')) {
    const parts = value.$ref.slice(2).split('/').map(p => p.replace(/~1/g, '/').replace(/~0/g, '~'));
    assert.ok(parts.reduce((obj, key) => obj?.[key], spec), 'Missing reference ' + value.$ref);
  }
  Object.values(value).forEach(checkRefs);
}
checkRefs(spec);
for (const file of ['changes.md', 'examples.md', 'authentication.md']) {
  const guide = fs.readFileSync(path.join(root, 'api', file), 'utf8');
  for (const [, verb, endpoint] of guide.matchAll(/`(GET|POST|PUT|DELETE|PATCH) (\/[^`? ]+)(?:\?[^`]*)?`/g)) {
    const name = verb + ' /v1' + endpoint.replace(/^\/v1\//, '/');
    assert.ok(operations.has(name), file + ' references unknown operation ' + name);
  }
}
console.log('OpenAPI verified ' + operations.size + ' operations on ' + Object.keys(spec.paths).length + ' paths.');
