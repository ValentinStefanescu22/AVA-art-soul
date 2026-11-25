"use client";

import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import s from "./gallery.module.css";

export type GalleryPhoto = { id: number; album: string; alt: string; thumb: ReactNode; full: ReactNode };
export type GalleryAlbum = { id: string; title: string; note: string; covers: ReactNode[] };
type Copy = {
  albumsLabel: string;
  openPrefix: string;
  lightbox: { label: string; close: string; prev: string; next: string };
};

/**
 * The albums row, the grid of the chosen album and the full-screen viewer (a native <dialog>: Esc, focus trap and
 * focus return come from the browser). Photos arrive as ready-made <Picture>s from the server page, so no image
 * data is imported here.
 */
export function Gallery({
  albums,
  photos,
  soon,
  copy,
}: {
  albums: GalleryAlbum[];
  photos: GalleryPhoto[];
  soon: ReactNode;
  copy: Copy;
}) {
  const [album, setAlbum] = useState(albums[0]!.id);
  const [open, setOpen] = useState<number | null>(null); // position in `list`
  const dlg = useRef<HTMLDialogElement>(null);
  const from = useRef<HTMLElement | null>(null);
  const grid = useRef<HTMLDivElement>(null);
  const x0 = useRef<number | null>(null);
  const current = albums.find((a) => a.id === album)!;
  const list = album === albums[0]!.id ? photos : photos.filter((p) => p.album === album);
  const photo = open === null ? null : list[open]!;

  useEffect(() => {
    const d = dlg.current;
    if (d && open !== null && !d.open) d.showModal();
  }, [open]);

  const step = (d: number) => setOpen((i) => (i === null ? i : (i + d + list.length) % list.length));
  const close = () => dlg.current?.close();

  return (
    <>
      <ul className={s.albs} aria-label={copy.albumsLabel}>
        {albums.map((a, i) => (
          <li key={a.id} data-reveal="">
            <button
              type="button"
              className={s.alb}
              aria-pressed={a.id === album}
              onClick={() => {
                setAlbum(a.id);
                // after React draws the album: glide to its photos (smooth via CSS, instant with reduced motion)
                requestAnimationFrame(() => grid.current?.scrollIntoView({ block: "start" }));
              }}
              style={{ "--i": i } as CSSProperties}
            >
              <span className={s.stack} aria-hidden="true">
                {a.covers.map((c, k) => (
                  <span key={k}>{c}</span>
                ))}
              </span>
              <b>{a.title}</b>
              <small>{a.note}</small>
            </button>
          </li>
        ))}
        <li data-reveal="">{soon}</li>
      </ul>
      <div className={s.open} ref={grid}>
        <h2 id="gal-album">{current.title}</h2>
        <ul className={s.grid} aria-labelledby="gal-album">
          {list.map((p, i) => (
            <li key={p.id}>
              <button
                type="button"
                className={s.it}
                aria-label={copy.openPrefix + p.alt}
                onClick={(e) => {
                  from.current = e.currentTarget;
                  setOpen(i);
                }}
              >
                {p.thumb}
              </button>
            </li>
          ))}
        </ul>
      </div>

      <dialog
        ref={dlg}
        className={s.lb}
        aria-label={copy.lightbox.label}
        onClose={() => {
          setOpen(null);
          from.current?.focus({ preventScroll: true });
        }}
        onClick={(e) => e.target === e.currentTarget && close()}
        onKeyDown={(e) => {
          if (e.key === "ArrowLeft") step(-1);
          if (e.key === "ArrowRight") step(1);
        }}
        onTouchStart={(e) => (x0.current = e.touches[0]!.clientX)}
        onTouchEnd={(e) => {
          if (x0.current === null) return;
          const dx = e.changedTouches[0]!.clientX - x0.current;
          if (Math.abs(dx) > 50) step(dx < 0 ? 1 : -1);
          x0.current = null;
        }}
      >
        <button type="button" className={`${s.nv} ${s.x}`} aria-label={copy.lightbox.close} onClick={close}>
          <svg viewBox="0 0 16 16" aria-hidden="true">
            <path d="M4 4l8 8M12 4l-8 8" />
          </svg>
        </button>
        <button type="button" className={`${s.nv} ${s.pv}`} aria-label={copy.lightbox.prev} onClick={() => step(-1)}>
          <svg viewBox="0 0 16 16" aria-hidden="true">
            <path d="M10 3L5 8l5 5" />
          </svg>
        </button>
        <figure>
          {photo && (
            <div key={photo.id} className={s.big}>
              {photo.full}
            </div>
          )}
          <figcaption aria-live="polite">{photo?.alt}</figcaption>
        </figure>
        <button type="button" className={`${s.nv} ${s.nx}`} aria-label={copy.lightbox.next} onClick={() => step(1)}>
          <svg viewBox="0 0 16 16" aria-hidden="true">
            <path d="M6 3l5 5-5 5" />
          </svg>
        </button>
      </dialog>
    </>
  );
}
