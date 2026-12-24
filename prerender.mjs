import { build } from 'vite'
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { createElement as h } from 'react'
import { renderToString } from 'react-dom/server'
import { StaticRouter } from 'react-router'

// Bundle the same components and hashed assets as the browser build.
await build({build: {ssr: 'src/App.tsx', outDir: 'node_modules/.tmp/naavi-ssr', emptyOutDir: true}})
const {Site, pages, metadata, origin, brand} = await import('./node_modules/.tmp/naavi-ssr/App.js')
const template = readFileSync('dist/index.html','utf8')
const escape = value => value.replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;')
function write(path, html) {
  mkdirSync('dist' + path, {recursive:true})
  writeFileSync('dist' + path + 'index.html', html)
}
const organization = {
  '@context':'https://schema.org', '@type':'Organization', '@id':origin+'/#organization',
  name:brand, url:origin+'/', logo:origin+'/Naavi-edu-logo.png',
  telephone:'+919606981268', email:'naavieduconsulting@gmail.com',
  address:{'@type':'PostalAddress',addressLocality:'Bengaluru',addressRegion:'Karnataka',addressCountry:'IN'}
}
const paths = Object.keys(pages)
for (const path of paths) {
  const {title, description, url} = metadata(path)
  const body = renderToString(h(StaticRouter,{location:path},h(Site)))
    .replace(/href="(\/[^"?#]*)([?#][^"]*)?"/g, (link, base, suffix='') => {
      const route = base.replace(/\/*$/, '/')
      return pages[route] ? 'href="'+route+suffix+'"' : link
    })
  if (!body.includes('<h1>')) throw Error('Missing content at '+path)
  const head = [
    '<title>'+escape(title)+'</title>',
    '<meta name="description" content="'+escape(description)+'">',
    '<link rel="canonical" href="'+url+'">',
    ...Object.entries({title,description,url,type:'website',site_name:brand,image:origin+'/Naavi-edu-logo.png'})
      .map(([key,value])=>'<meta property="og:'+key+'" content="'+escape(value)+'">'),
    '<script type="application/ld+json">'+JSON.stringify(organization)+'</script>'
  ].join('\n  ')
  write(path, template.replace(/<title>.*?<\/title>/,'').replace(/<meta name="description"[^>]*>/,()=>head)
    .replace('<div id="root"></div>',()=>'<div id="root">'+body+'</div>'))
}
for (const [alias,path] of Object.entries({'/courses/':'/services/', '/admissions/':'/contact/', '/services/edutech/':'/edutech/'})) {
  write(alias, '<!doctype html><meta charset="utf-8"><title>'+brand+'</title><link rel="canonical" href="'+origin+path+'"><meta http-equiv="refresh" content="0;url='+path+'"><a href="'+path+'">Continue</a>')
}
writeFileSync('dist/404.html','<!doctype html><title>Page not found | '+brand+'</title><meta name="robots" content="noindex"><h1>Page not found</h1><a href="/">Return to Naavi Edu Consulting</a>')
writeFileSync('dist/robots.txt','User-agent: *\nAllow: /\nSitemap: '+origin+'/sitemap.xml\n')
writeFileSync('dist/sitemap.xml', ['<?xml version="1.0" encoding="UTF-8"?>','<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
  ...paths.map(path=>'  <url><loc>'+origin+path+'</loc></url>'),'</urlset>',''].join('\n'))
