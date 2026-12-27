import {build} from 'esbuild';
import {renderToStaticMarkup} from 'react-dom/server';
import React from 'react';
import {projects} from '../src/data.js';
import assert from 'node:assert/strict';
import {rm} from 'node:fs/promises';
const bundle=new URL('../.render-test.mjs',import.meta.url);
try{
 await build({entryPoints:['src/main.jsx'],outfile:bundle.pathname,bundle:true,platform:'node',format:'esm',packages:'external',plugins:[{name:'ignore-css',setup(b){b.onResolve({filter:/\.css$|^@fontsource-variable\/inter$/},()=>({path:'ignored',namespace:'ignored'}));b.onLoad({filter:/.*/,namespace:'ignored'},()=>({contents:'',loader:'js'}));}}]});
 const {App}=await import(bundle.href);
 const routes=[['/','Mahmood Shakir'],['/projects','Explore my projects'],['/about','Professional profile'],['/contact','Let’s connect.'],...projects.map(p=>['/projects/'+p.id,p.title]),['/404','Page not found']];
 for(const [route,title] of routes){
  const html=renderToStaticMarkup(React.createElement(App,{initialRoute:route}));
  assert.ok(html.includes(title.replaceAll("&","&amp;")),route);
  if(route.startsWith('/projects/'))assert.ok(html.includes('Interactive sandbox')&&html.includes('System architecture')&&html.includes('Sample input'),route);
  console.log('PASS initial React render:',route);
 }
}finally{await rm(bundle,{force:true})}
