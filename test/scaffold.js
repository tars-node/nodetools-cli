'use strict';
const assert = require('node:assert/strict');
const test = require('node:test');
const path = require('node:path');
const fs = require('node:fs');
const http = require('node:http');
const Generator = require('../build/tarsInit/generator').default;

test('generated native HTTP service can answer a real request', async t => {
    const cwd = process.cwd();
    const dir = fs.mkdtempSync(path.join(require('node:os').tmpdir(), 'scaffold-'));
    t.after(() => {
        process.chdir(cwd);
        fs.rmSync(dir, {recursive: true, force: true});
    });
    process.chdir(dir);
    const generator = new Generator({
        cmd: true, application: 'Demo', server: 'hello', obj: 'HelloObj',
        language: 'JavaScript', protocol: 'http', httpapp: 'native http'
    });
    // This template needs only built-in modules. Avoid installing its dev tools.
    t.mock.method(generator, '_install', async () => {});
    await generator.run();
    const pkg = require(path.join(dir, 'hello/package.json'));
    assert.equal(pkg.name, 'hello');
    assert.equal(pkg.devDependencies['@tars/nodetools-cli'], '^' + require('../package.json').version);
    const create = t.mock.method(http, 'createServer');
    process.env.IP = '127.0.0.1';
    process.env.PORT = '0';
    require(path.join(dir, 'hello', pkg.main));
    const server = create.mock.calls[0].result;
    t.after(() => server.close());
    await require('node:events').once(server, 'listening');
    const response = await fetch('http://127.0.0.1:' + server.address().port, {signal: AbortSignal.timeout(3000)});
    assert.equal(response.status, 200);
    assert.equal(await response.text(), 'hello tars\n');
});
