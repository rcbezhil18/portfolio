import fs from "node:fs";
import path from "node:path";

const outDir = path.resolve(process.cwd(), "out");

function walkAndFlattenRsc(dir) {
  if (!fs.existsSync(dir)) return 0;
  let copied = 0;

  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const fullPath = path.join(dir, entry.name);
    if (!entry.isDirectory()) continue;

    if (entry.name.startsWith("__next.")) {
      // Flatten any Windows nested segment path under __next.* to sibling dot-joined .txt paths
      const collect = [];
      const visit = (subDir, parts) => {
        for (const sub of fs.readdirSync(subDir, { withFileTypes: true })) {
          const sp = path.join(subDir, sub.name);
          if (sub.isDirectory()) {
            visit(sp, [...parts, sub.name]);
          } else if (sub.name.endsWith(".txt")) {
            collect.push({ src: sp, flatName: [entry.name, ...parts, sub.name].join(".") });
          }
        }
      };
      visit(fullPath, []);
      for (const item of collect) {
        const dest = path.join(dir, item.flatName);
        if (!fs.existsSync(dest)) {
          fs.copyFileSync(item.src, dest);
          copied += 1;
        }
      }
    } else {
      copied += walkAndFlattenRsc(fullPath);
    }
  }
  return copied;
}

const total = walkAndFlattenRsc(outDir);
console.log(`[postbuild] Flattened ${total} static Next.js RSC segment file(s) in out/`);
