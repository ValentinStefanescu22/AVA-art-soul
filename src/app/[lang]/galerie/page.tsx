import type { Metadata } from "next";
import { Gallery } from "@/components/galerie/Gallery";
import { Arrow } from "@/components/icons";
import { Picture } from "@/components/ui/Picture";
import { content } from "@/content";
import { albumText, ALBUMS, photoAlt, PHOTOS } from "@/content/galerie";
import { toLocale } from "@/lib/i18n";
import { pageMetadata } from "@/lib/seo";
import s from "./page.module.css";
import g from "@/components/galerie/gallery.module.css";

type Props = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return pageMetadata(toLocale((await params).lang), "galerie");
}

/**
 * Galerie, as on the approved canvas page (Galerie2Albume, „Apple Photos”): the albums as stacks of photos, the
 * chosen album's grid, a full-screen viewer. Albums and photos come from src/content/galerie.ts.
 */
export default async function Galerie({ params }: Props) {
  const lang = toLocale((await params).lang);
  const C = content(lang).galerie.GALERIE;
  const photo = (id: number) => PHOTOS.find((p) => p.id === id)!; // by id: the list's order is the gallery's, not the ids'
  // `key`: the covers travel to the client component as an array, and React wants keys on arrays of elements.
  const pic = (id: number, sizes: string, alt: string, priority = false) => (
    <Picture
      key={id}
      image={photo(id).image}
      alt={alt}
      sizes={sizes}
      priority={priority}
      style={{ objectPosition: photo(id).pos }}
    />
  );
  const albums = ALBUMS.map((a, i) => {
    const n = a.id === "toate" ? PHOTOS.length : PHOTOS.filter((p) => p.album === a.id).length;
    const { title, note } = albumText(a, lang);
    return {
      id: a.id,
      title,
      note: `${note} · ${C.count(n)}`,
      // The first album's top photo (the last of the stack) is the page's LCP on phones: load it first, not lazily.
      covers: a.covers.map((id, k) =>
        pic(id, "(max-width: 980px) 45vw, 220px", "", i === 0 && k === a.covers.length - 1),
      ),
    };
  });
  const photos = PHOTOS.map((p) => {
    const alt = photoAlt(p, lang);
    return {
      id: p.id,
      album: p.album,
      alt,
      thumb: pic(p.id, "(max-width: 980px) 50vw, 300px", alt),
      full: pic(p.id, "(max-width: 980px) 100vw, 90vw", alt),
    };
  });

  return (
    <section className={s.gl} aria-labelledby="gal-h">
      <div className={s.wrap}>
        <h1 id="gal-h" className={s.title}>
          {C.title}
        </h1>
        <p className={s.lede}>{C.lede}</p>
        <Gallery
          albums={albums}
          photos={photos}
          copy={{ albumsLabel: C.albumsLabel, openPrefix: C.lightbox.openPrefix, lightbox: C.lightbox }}
          soon={
            <div className={g.soonCard}>
              <span className={g.soon}>{C.soon.text}</span>
              <b>{C.soon.title}</b>
              <small>{C.soon.note}</small>
            </div>
          }
        />
        <div className={s.foot} data-reveal="">
          <a className={s.more} href={C.instagram.href}>
            {C.instagram.handle} {C.instagramLabel} <Arrow className={s.ar} />
          </a>
        </div>
      </div>
    </section>
  );
}
