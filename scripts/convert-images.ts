
import convert from "heic-convert";
import {
  mkdir,
  readFile,
  readdir,
  writeFile,
  rename,
} from "node:fs/promises";
import path from "node:path";
import { createHash } from "node:crypto";

const SOURCE_DIR = path.resolve("assets/images/source");
const OUTPUT_DIR = path.resolve("public/images");
const MANIFEST_PATH = path.resolve(".cache/image-manifest.json");

type Manifest = Record<string, string>;

async function getFiles(directory: string): Promise<string[]> {
  const entries = await readdir(directory, {
    withFileTypes: true,
  });

  const files: string[] = [];

  for (const entry of entries) {
    const fullPath = path.join(directory, entry.name);

    if (entry.isDirectory()) {
      files.push(...await getFiles(fullPath));
    } else if (/\.(jpe?g|heic|heif)$/i.test(entry.name)) {
      files.push(fullPath);
    }
  }

  return files;
}

function hashBuffer(buffer: Buffer): string {
  return createHash("sha256").update(buffer).digest("hex");
}

async function loadManifest(): Promise<Manifest> {
  try {
    return JSON.parse(
      await readFile(MANIFEST_PATH, "utf-8")
    );
  } catch {
    return {};
  }
}

async function main() {
  const files = await getFiles(SOURCE_DIR);
  const manifest = await loadManifest();

  let converted = 0;
  let copied = 0;
  let skipped = 0;

  for (const sourcePath of files) {
    const relativePath = path.relative(SOURCE_DIR, sourcePath);
    const outputPath = path.join(
      OUTPUT_DIR,
      relativePath.replace(/\.(jpe?g|heic|heif)$/i, ".jpg")
    );

    const sourceBuffer = await readFile(sourcePath);
    const currentHash = hashBuffer(sourceBuffer);

    const outputExists = await readFile(outputPath)
      .then(() => true)
      .catch(() => false);

    if (
      outputExists &&
      manifest[relativePath] === currentHash
    ) {
      console.log(`Skipping: ${relativePath}`);
      skipped++;
      continue;
    }

    const isHeic = /\.(heic|heif)$/i.test(sourcePath);
    const jpegBuffer = isHeic
      ? Buffer.from(await convert({
          buffer: sourceBuffer,
          format: "JPEG",
          quality: 0.85,
        }))
      : sourceBuffer;

    await mkdir(path.dirname(outputPath), {
      recursive: true,
    });

    const tempPath = `${outputPath}.tmp`;

    await writeFile(tempPath, jpegBuffer);
    await rename(tempPath, outputPath);

    manifest[relativePath] = currentHash;

    if (isHeic) {
      console.log(`Converted: ${relativePath}`);
      converted++;
    } else {
      console.log(`Copied: ${relativePath}`);
      copied++;
    }
  }

  await mkdir(path.dirname(MANIFEST_PATH), {
    recursive: true,
  });

  await writeFile(
    MANIFEST_PATH,
    JSON.stringify(manifest, null, 2)
  );

  console.log("\nImage conversion completed.");
  console.log(`Converted: ${converted}`);
  console.log(`Copied: ${copied}`);
  console.log(`Skipped: ${skipped}`);
}

main().catch((error) => {
  console.error("Image conversion failed:", error);
  process.exitCode = 1;
});
