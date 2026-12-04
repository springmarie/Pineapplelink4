// Prisma's generated client loads its query compiler either through a bundler
// specific wasm import or a filesystem read, and neither works in a deployed
// Cloudflare Worker. This writes a tiny loader module with a static .wasm import
// (which Wrangler bundles as a Worker module) and points the generated client at it.
import { existsSync, readFileSync, writeFileSync } from "node:fs";

const dir = "node_modules/.prisma/client";
const wasmPath = `${dir}/query_compiler_bg.wasm`;

if (!existsSync(wasmPath)) {
  console.log("prisma compiler patch skipped (no query compiler wasm)");
  process.exit(0);
}

const loaderPath = `${dir}/compiler-wasm-loader.mjs`;
writeFileSync(loaderPath, `import compiler from "./query_compiler_bg.wasm";\n\nexport default compiler;\n`);

const marker = "/* prisma compiler wasm via static module import */";
let patched = 0;

for (const file of ["index.js", "wasm.js"]) {
  const path = `${dir}/${file}`;
  if (!existsSync(path)) continue;
  let source = readFileSync(path, "utf8");
  if (source.includes(marker)) continue;

  const at = source.indexOf("getQueryCompilerWasmModule:");
  if (at === -1) continue;

  const bodyStart = source.indexOf("{", at);
  if (bodyStart === -1) continue;

  let depth = 0;
  let end = -1;
  for (let i = bodyStart; i < source.length; i++) {
    if (source[i] === "{") depth++;
    else if (source[i] === "}") {
      depth--;
      if (depth === 0) {
        end = i;
        break;
      }
    }
  }
  if (end === -1) continue;

  const replacement =
    `getQueryCompilerWasmModule: async () => { ${marker}\n` +
    `      const { default: compiler } = await import("./compiler-wasm-loader.mjs")\n` +
    `      return compiler\n` +
    `    }`;

  source = source.slice(0, at) + replacement + source.slice(end + 1);
  writeFileSync(path, source);
  patched++;
}

console.log(`prisma compiler patch applied to ${patched} file(s)`);
