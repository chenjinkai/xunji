#!/usr/bin/env node
'use strict';
// 本机临时图片回传服务：页面用 Canvas 生成 WebP 后 POST 到 /save?name=xxx.webp。
// 仅监听 127.0.0.1，用于配合浏览器裁切图片；生成完成后应停止该服务。
// 用法:
//   node image_server.js [port] [assets目录]
//   node image_server.js 8125 assets

const http = require('http');
const fs = require('fs');
const path = require('path');

const port = Number(process.argv[2] || 8125);
const assetsRoot = path.resolve(process.cwd(), process.argv[3] || 'assets');
const page = '<!doctype html><meta charset="utf-8"><title>image tool</title><body>Image optimizer ready.</body>';

function send(res, status, body, type) {
  res.writeHead(status, {
    'Content-Type': type || 'text/plain; charset=utf-8',
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Headers': '*'
  });
  res.end(body);
}

const server = http.createServer(function (req, res) {
  if (req.method === 'OPTIONS') {
    res.writeHead(204, {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Headers': '*'
    });
    return res.end();
  }

  if (req.method === 'GET' && (req.url === '/' || req.url === '/index.html')) {
    return send(res, 200, page, 'text/html; charset=utf-8');
  }

  if (req.method === 'POST' && req.url.indexOf('/save?name=') === 0) {
    const requestedName = (new URL(req.url, 'http://x').searchParams.get('name') || '').replace(/\\/g, '/');
    if (!/^[a-z0-9][a-z0-9-]*(?:\/[a-z0-9][a-z0-9-]*)+\.webp$/.test(requestedName)) {
      return send(res, 400, 'invalid name');
    }
    const chunks = [];
    req.on('data', function (chunk) { chunks.push(chunk); });
    req.on('end', function () {
      const raw = Buffer.concat(chunks).toString('utf8');
      const base64 = raw.replace(/^data:image\/webp;base64,/, '');
      const target = path.join(assetsRoot, requestedName);
      if (path.relative(assetsRoot, target).startsWith('..')) {
        return send(res, 400, 'invalid path');
      }
      fs.mkdirSync(path.dirname(target), { recursive: true });
      fs.writeFileSync(target, Buffer.from(base64, 'base64'));
      return send(res, 200, 'ok');
    });
    return;
  }

  return send(res, 404, 'not found');
});

server.listen(port, '127.0.0.1', function () {
  console.log('image server ready: http://127.0.0.1:' + port + '/ -> ' + assetsRoot);
});
