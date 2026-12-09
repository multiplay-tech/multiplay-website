import assert from 'node:assert/strict';
import test from 'node:test';
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import ts from 'typescript';
import { root } from './audit-lib.mjs';

const require = createRequire(import.meta.url);
function loadTypeScript(file) {
  const output = ts.transpileModule(fs.readFileSync(file,'utf8'), {
    compilerOptions: { target: ts.ScriptTarget.ES2017, module: ts.ModuleKind.CommonJS, esModuleInterop: true },
  }).outputText;
  const module = { exports: {} };
  const localRequire = (specifier) => specifier.endsWith('.json')
    ? require(path.resolve(path.dirname(file),specifier))
    : loadTypeScript(path.resolve(path.dirname(file),specifier + '.ts'));
  new Function('require','module','exports',output)(localRequire,module,module.exports);
  return module.exports;
}

const { filterCatalogue, readGymFilters, gymFilterUrl, createPaginationKey, PAGE_SIZE, emptyGymFilters } =
  loadTypeScript(path.join(root,'src/components/catalog-filters.ts'));
const product = (slug, type, muscleGroups, name = slug) => ({
  slug, name, category: 'gym-equipment',
  gym: type ? { status:'classified',equipmentType:type,muscleGroups } : { status:'pending-review' },
});
const catalogue = [
  product('leg-press','plate-loaded-machines',['legs','glutes'],'Incline Leg Press'),
  product('chest-press','plate-loaded-machines',['chest'],'Chest Press'),
  product('pulley','functional-trainers',['full-body','back','chest'],'High Pulley'),
  product('bike','cardio-equipment',['cardio'],'Spin Bike'),
  product('pending',null,[],'Unresolved'),
];
const search = (equipment=[], muscles=[], query='') => filterCatalogue(catalogue,'gym-equipment','all',query,{equipment,muscles}).map(p=>p.slug);
test('All Equipment and cleared filters include unresolved products', () => assert.deepEqual(search(),catalogue.map(p=>p.slug)));
test('One and several equipment types use OR', () => {
  assert.deepEqual(search(['cardio-equipment']),['bike']);
  assert.deepEqual(search(['cardio-equipment','functional-trainers']),['pulley','bike']);
});
test('One and several training purposes use OR and return unique cards', () => {
  assert.deepEqual(search([],['legs']),['leg-press']);
  assert.deepEqual(search([],['chest','back']),['chest-press','pulley']);
  assert.deepEqual(search([],['legs','glutes']),['leg-press']);
});
test('Equipment, training purposes and search combine with AND', () => {
  assert.deepEqual(search(['plate-loaded-machines'],['chest','legs'],'incline'),['leg-press']);
  assert.deepEqual(search(['functional-trainers'],['back'],'functional trainers'),['pulley']);
  assert.deepEqual(search(['cardio-equipment'],['legs']),[]);
});
test('Search recognises purpose labels and equipment identifiers', () => {
  assert.deepEqual(search([],[],'full body'),['pulley']);
  assert.deepEqual(search([],[],'plate-loaded-machines'),['leg-press','chest-press']);
});
test('Shared URL preserves filters, ignores invalid values and supports clearing', () => {
  const filters = readGymFilters('?equipment=plate-loaded-machines,INVALID&equipment=cardio-equipment&muscles=legs,legs');
  assert.deepEqual(filters,{equipment:['plate-loaded-machines','cardio-equipment'],muscles:['legs']});
  const url = new URL('https://example.test/catalog/gym-equipment?ref=catalog#grid');
  const shared = new URL(gymFilterUrl(url,filters),url);
  assert.deepEqual(readGymFilters(shared.search),filters);
  assert.equal(gymFilterUrl(shared,emptyGymFilters),'/catalog/gym-equipment?ref=catalog#grid');
});
test('Search and filter changes replace the paginated grid instance', () => {
  const key = (query,filters) => createPaginationKey('gym-equipment','all',query,'default',filters);
  assert.equal(PAGE_SIZE,24);
  assert.notEqual(key('',emptyGymFilters),key('bike',emptyGymFilters));
  assert.notEqual(key('',emptyGymFilters),key('',{equipment:[],muscles:['legs']}));
  assert.notEqual(key('',emptyGymFilters),key('',{equipment:['benches'],muscles:[]}));
});
