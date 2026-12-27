import test from 'node:test';
import assert from 'node:assert/strict';
import {projects,categories} from '../src/data.js';
import {simulationReducer as reduce,initialSimulation as initial} from '../src/simulation.js';

test('Project inventory: twelve unique slugs, category counts and complete bilingual content',()=>{
 assert.equal(projects.length,12);assert.equal(new Set(projects.map(p=>p.id)).size,12);
 assert.deepEqual(categories.slice(1).map(c=>projects.filter(p=>p.category===c.id).length),[3,8,1]);
 for(const p of projects){
  for(const field of ['subtitle','context','summary','problem','solution','decisions','evidence']){
   assert.ok(p[field].en&&p[field].de,p.id+' '+field);
  }
  assert.ok(p.steps.length>=3&&p.tech.length>0&&p.scenarios.length>0);
  for(const n of p.steps)assert.ok(n.name.en&&n.name.de&&n.description.en&&n.description.de&&n.tech&&n.input&&n.output);
 }
});
for(const p of projects)for(const sc of p.scenarios)test(p.id+' — '+sc.name.en,()=>{
 const last=p.steps.length-1,action=type=>({type,last});
 assert.equal(sc.outputs.length,p.steps.length);assert.ok(sc.result.en&&sc.result.de&&sc.name.en&&sc.name.de);
 assert.ok(Object.keys(sc.fields).length&&sc.outputs.every(x=>typeof x==='string'&&x.length));
 let state=initial;
 for(let i=0;i<=last;i++){state=reduce(state,action('step'));assert.equal(state.stage,i);}
 assert.equal(state.stage,last);assert.deepEqual(reduce(state,action('step')),state);
 state=reduce(state,action('reset'));assert.deepEqual(state,initial);
 state=reduce(state,action('start'));assert.deepEqual(state,{stage:0,running:true});
 state=reduce(state,action('pause'));assert.equal(state.running,false);
 assert.deepEqual(reduce(state,action('tick')),state);
 state=reduce(state,action('start'));
 for(let i=1;i<=last;i++){state=reduce(state,action('tick'));assert.equal(state.stage,i);}
 assert.deepEqual(state,{stage:last,running:false});
 assert.deepEqual(reduce(state,action('start')),{stage:0,running:true});
});

test('Workflow graph integrity and scenario paths',()=>{for(const p of projects.filter(p=>p.graph)){const {nodes,edges}=p.graph;assert.equal(nodes.length,p.steps.length);for(const e of edges){assert.ok(nodes[e.a]&&nodes[e.b]);}for(const sc of p.scenarios){assert.ok(sc.active.length);assert.ok(sc.active.every(i=>nodes[i]));}}});

import {evaluate,samples,amountPoints} from '../src/watchdog.js';
test('WatchDog amount band boundaries',()=>assert.deepEqual([0,5,5.01,10,10.01,20,20.01,35,35.01].map(amountPoints),[40,40,28,28,16,16,6,6,0]));
test('WatchDog first match, hard gates and early stop',()=>{const results=samples.map(s=>evaluate(s.receipt));assert.deepEqual(results.map(x=>x.label),['REAL','UNSURE','FAKE','STOP']);assert.equal(results[0].match.id,'TR-101');assert.equal(results[1].match.id,'TR-102');assert.equal(results[1].score,59);assert.equal(results[2].score,49);assert.equal(results[3].ranked.length,0);assert.equal(results[0].dates.length,3);});
