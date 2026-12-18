import { copyFileSync } from "node:fs";
import { join } from "node:path";

const artwork = new URL("./bread.jpg", import.meta.url);
const outputDirectory = process.argv[2] ?? "/output";
copyFileSync(artwork, join(outputDirectory, "entry.png"));
