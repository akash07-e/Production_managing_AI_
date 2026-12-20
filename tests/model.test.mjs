import {test} from 'node:test';import assert from 'node:assert/strict';import {modules,clients,items,allowed,visible,attention} from '../data.mjs';
test('all modules represented',()=>assert.deepEqual(new Set(items.map(x=>x.module)),new Set(modules)));
test('all records linked to existing client',()=>assert.ok(items.every(x=>clients.some(c=>c.id===x.client))));
test('editor restricted to two apps in derived views',()=>{assert.deepEqual(allowed('editor'),['Projects','Clients']);assert.ok(visible('editor').every(x=>allowed('editor').includes(x.module)));assert.ok(attention('editor').every(x=>allowed('editor').includes(x.module)))});
test('attention excludes completed and non-urgent',()=>assert.ok(attention('manager').every(x=>x.urgent&&x.waiting!=='done')));
test('Sunrise briefing covers all five modules',()=>assert.equal(new Set(items.filter(x=>x.client==='sunrise').map(x=>x.module)).size,5));
test('client messages present',()=>assert.ok(clients.every(c=>c.message&&c.sent&&c.contact)));
