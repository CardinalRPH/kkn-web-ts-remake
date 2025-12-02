import { readdir, stat } from "fs/promises";
import path from "path";
import sharp from "sharp";

async function compressAll() {
  const dir = path.join("src", "assets", "allImgs");

  const files = await readdir(dir);

  for (const file of files) {
    const filePath = path.join(dir, file);
    const fileStat = await stat(filePath);

    if (!fileStat.isFile()) continue;

    const ext = path.extname(file).toLowerCase();
    const name = path.basename(file, ext);

    try {
      if (ext === ".jpg" || ext === ".jpeg") {
        await sharp(filePath)
          .jpeg({ quality: 75 })
          .toFile(path.join(dir, `${name}-min.jpg`));

        await sharp(filePath)
          .webp({ quality: 80 })
          .toFile(path.join(dir, `${name}.webp`));
      }

      if (ext === ".png") {
        await sharp(filePath)
          .png({ compressionLevel: 8 })
          .toFile(path.join(dir, `${name}-min.png`));

        await sharp(filePath)
          .webp({ quality: 80 })
          .toFile(path.join(dir, `${name}.webp`));
      }

      console.log(`✅ Compressed: ${file}`);
    } catch (err) {
      console.warn(`⚠ Skip gagal compress: ${file}`);
      console.error(err)
    }
  }
}

compressAll();
