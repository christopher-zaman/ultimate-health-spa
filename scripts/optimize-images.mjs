import sharp from "sharp";
import fs from "node:fs/promises";
import path from "node:path";

const sourceDirectory = path.resolve("source-images");
const outputDirectory = path.resolve("public/images");

const images = [
  // Before & After
  ["1E5DF", "before-after/tox-results-01"],
  ["B0579", "before-after/tox-results-02"],
  ["F2529", "before-after/tox-results-03"],

  // Team
  ["286F0", "team/soni-gomez"],
  ["CE9B7", "team/soni-gomez-portrait"],
  ["DCE02", "team/amanda-gaskin-treatment-room"],
  ["FE810", "team/amanda-with-client"],

  // Treatments
  ["A72D7", "treatments/soni-waxing"],
  ["E89BB", "treatments/soni-treatment-room"],
  ["88F32", "treatments/soni-facial"],
  ["6FA9F", "treatments/amanda-consultation"],
  ["CB0D4", "treatments/amanda-injectables"],
  ["2A82E", "treatments/treatment-session"],

  // Events
  ["03871", "events/southern-roots-01"],
  ["5AAAC", "events/southern-roots-02"],

  // Interior
  ["D2F31", "interior/spa-interior"],
  ["4B965", "interior/spa-hallway"],
];

async function getImageFiles(directory) {
  const entries = await fs.readdir(directory, {
    withFileTypes: true,
  });

  const files = [];

  for (const entry of entries) {
    const fullPath = path.join(directory, entry.name);

    if (entry.isDirectory()) {
      files.push(...await getImageFiles(fullPath));
    } else if (/\.(jpg|jpeg|png|webp)$/i.test(entry.name)) {
      files.push(fullPath);
    }
  }

  return files;
}

async function optimizeImages() {
  const files = await getImageFiles(sourceDirectory);

  let processed = 0;
  let failed = 0;
  let originalSize = 0;
  let optimizedSize = 0;

  console.log(`\nFound ${files.length} source images.\n`);

  for (const [prefix, destination] of images) {
    const matches = files.filter((file) =>
      path.basename(file).toUpperCase().startsWith(prefix)
    );

    if (matches.length !== 1) {
      console.warn(
        `Expected one match for ${prefix}, found ${matches.length}`
      );

      failed++;
      continue;
    }

    const source = matches[0];

    const output = path.join(
      outputDirectory,
      `${destination}.webp`
    );

    try {
      await fs.mkdir(path.dirname(output), {
        recursive: true,
      });

      const original = await fs.stat(source);

      const isComparison =
        destination.startsWith("before-after/");

      const result = await sharp(source)
        .rotate()
        .resize({
          width: 1200,
          withoutEnlargement: true,
        })
        .webp({
          quality: isComparison ? 94 : 85,
          effort: 6,
        })
        .toFile(output);

      originalSize += original.size;
      optimizedSize += result.size;
      processed++;

      console.log(
        `✓ ${destination}.webp ` +
        `(${result.width}x${result.height}) ` +
        `${Math.round(result.size / 1024)} KB`
      );
    } catch (error) {
      failed++;
      console.error(`Failed: ${prefix}`, error.message);
    }
  }

  console.log("\n--- Optimization Summary ---");
  console.log(`Processed: ${processed}`);
  console.log(`Failed: ${failed}`);

  console.log(
    `Original: ${(originalSize / 1048576).toFixed(2)} MB`
  );

  console.log(
    `Optimized: ${(optimizedSize / 1048576).toFixed(2)} MB`
  );

  if (originalSize > 0) {
    console.log(
      `Storage reduction: ${(
        (1 - optimizedSize / originalSize) * 100
      ).toFixed(1)}%`
    );
  }

  if (failed > 0) {
    process.exitCode = 1;
  }
}

optimizeImages().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});