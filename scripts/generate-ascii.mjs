import fs from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const images = [
  {
    input: "public/education/utec.webp",
    output: "content/ascii/utec.txt",
  },
  {
    input: "public/education/alfredo-rebaza.png",
    output: "content/ascii/alfredo-rebaza.txt",
  },
];

const WIDTH = 115;
const CHARACTERS = " .:-=+*#%@";

async function generateAscii(input, output) {
  const inputPath = path.resolve(input);
  const outputPath = path.resolve(output);

  const { data, info } = await sharp(inputPath)
    .flatten({ background: "#000000" })
    .grayscale()
    .normalize()
    .resize({
      width: WIDTH,
      fit: "inside",
      withoutEnlargement: true,
    })
    .raw()
    .toBuffer({ resolveWithObject: true });

  const lines = [];

  // Se saltan filas porque los caracteres son más altos que anchos.
  for (let y = 0; y < info.height; y += 2) {
    let line = "";

    for (let x = 0; x < info.width; x++) {
      const pixelIndex = y * info.width + x;
      const brightness = data[pixelIndex];

      // Invertido: las partes claras usan caracteres más densos.
      const normalizedBrightness = brightness / 255;
      const characterIndex = Math.round(
        normalizedBrightness * (CHARACTERS.length - 1),
      );

      line += CHARACTERS[characterIndex];
    }

    lines.push(line.trimEnd());
  }

  await fs.mkdir(path.dirname(outputPath), { recursive: true });
  await fs.writeFile(outputPath, lines.join("\n"), "utf8");

  console.log(`ASCII generado: ${output}`);
}

async function main() {
  for (const image of images) {
    await generateAscii(image.input, image.output);
  }
}

main().catch((error) => {
  console.error("No se pudo generar el ASCII:");
  console.error(error);
  process.exit(1);
});