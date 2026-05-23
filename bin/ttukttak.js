#!/usr/bin/env node
'use strict';

const args = process.argv.slice(2);
const cmd = args[0];

if (!cmd || cmd === '--help' || cmd === '-h' || cmd === 'help') {
  printHelp();
  process.exit(cmd ? 0 : 1);
}

if (cmd === '--version' || cmd === '-v' || cmd === 'version') {
  console.log(require('../package.json').version);
  process.exit(0);
}

const handlers = {
  init:  '../src/cmd/init.js',
  run:   '../src/cmd/run.js',
  open:  '../src/cmd/open.js',
  serve: '../src/cmd/serve.js',
};

if (!(cmd in handlers)) {
  console.error(`ttukttak: unknown command '${cmd}'`);
  console.error("run 'ttukttak help' to see available commands");
  process.exit(1);
}

require(handlers[cmd])(args.slice(1));

function printHelp() {
  console.log(`ttukttak — markdown-native AI company

usage:
  ttukttak init [path] [--engine <name>] [--obsidian]   scaffold a vault
  ttukttak run "<task>" [--engine <name>]               spawn the Chief and append a directive (one-shot)
  ttukttak serve [vault] [--engine <name>]              spawn the Chief and watch the vault (primary mode)
  ttukttak open [vault]                                 open the vault in Obsidian

  ttukttak version               print version
  ttukttak help                  print this help

docs: https://github.com/lds6210/ttukttak
`);
}
