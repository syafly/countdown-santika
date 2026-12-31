import fs from "fs";
import path from "path";
import Countdown from "./Countdown";

// semua gambar di public/images otomatis tampil, nama file bebas
export default function Page() {
  const dir = path.join(process.cwd(), "public/images");
  const photos = fs.readdirSync(dir).filter((f) => /\.(jpe?g|png|webp)$/i.test(f)).map((f) => `/images/${encodeURIComponent(f)}`);
  return <Countdown photos={photos} />;
}
