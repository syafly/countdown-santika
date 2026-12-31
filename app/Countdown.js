"use client";
import { useEffect, useRef, useState } from "react";
import Fireworks from "./Fireworks";

const TARGET = Date.parse("2027-01-01T00:00:00+08:00"); // 00.00 WITA
const VIDEO = "/videos/video-10.mp4"; // satu video untuk 1 menit terakhir dan seterusnya

export default function Countdown({ photos }) {
  const [left, setLeft] = useState(null);
  const [photo, setPhoto] = useState(0);
  const [error, setError] = useState(false);
  const video = useRef(null);
  const stage = useRef(null);

  useEffect(() => {
    // tambahkan ?test di URL untuk uji coba: hitung mundur mulai dari 65 detik
    const target = new URLSearchParams(location.search).has("test") ? Date.now() + 65000 : TARGET;
    const tick = () => setLeft(Math.max(0, Math.ceil((target - Date.now()) / 1000)));
    tick();
    const t = setInterval(tick, 200);
    const p = setInterval(() => setPhoto((x) => (x + 1) % Math.max(1, photos.length)), 6000);
    return () => { clearInterval(t); clearInterval(p); };
  }, []);

  const final = left !== null && left <= 60;
  const done = left === 0;

  useEffect(() => { if (final) stage.current?.scrollIntoView({ behavior: "smooth" }); }, [final]);
  useEffect(() => { if (final) video.current?.play().catch(() => {}); }, [final]);

  if (left === null) return null;
  const units = [["Hari", left / 86400], ["Jam", (left % 86400) / 3600], ["Menit", (left % 3600) / 60], ["Detik", left % 60]];

  return (
    <main>
      <section className="hero">
        {photos.map((s, i) => <div key={s} className={`photo ${i === photo ? "on" : ""}`} style={{ backgroundImage: `url(${s})` }} />)}
        <div className="shade" />
        <div className="stars" />
        {!final && <Fireworks />}
        <div className="lanterns">{Array.from({ length: 12 }, (_, i) => <i key={i} style={{ left: `${(i * 37) % 100}%`, animationDelay: `${-i * 1.7}s`, animationDuration: `${22 + (i % 5) * 5}s` }} />)}</div>
        <div className="content">
          <h1>{[..."Menuju 2027"].map((ch, i) => <i key={i} style={{ animationDelay: `${i * 0.08}s` }}>{ch === " " ? "\u00a0" : ch}</i>)}</h1>
          <p>Hotel Santika Makassar</p>
          {!photos.length && <small>Taruh foto hotel di folder public/images</small>}
          <div className="clock">
            {units.map(([name, v]) => {
              const n = String(Math.floor(v)).padStart(2, "0");
              return <div key={name}><b key={n}>{n}</b><span>{name}</span></div>;
            })}
          </div>
        </div>
      </section>

      <section className="stage" ref={stage}>
        <div className={`clip ${final ? "on" : ""}`}>
          <video ref={video} src={VIDEO} muted playsInline loop preload="auto" onError={() => setError(true)} />
          {error && <small>Video tidak bisa diputar. Cek public{VIDEO} (format mp4 H.264).</small>}
        </div>
        {final && (done || error) && <Fireworks strong />}
        <div className="big">
          {done ? <h2>Selamat Tahun Baru 2027!<span>dari keluarga besar Hotel Santika Makassar</span></h2>
            : final ? <strong key={left}>{left}</strong>
            : <p>Kembang api dimulai 1 menit sebelum tahun baru</p>}
        </div>
      </section>
    </main>
  );
}
