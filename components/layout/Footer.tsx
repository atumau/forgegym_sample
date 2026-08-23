import Link from "next/link";
import { mapsEmbedSrc, navLinks, site, waLink } from "@/lib/site";
import styles from "./Footer.module.css";

export default function Footer() {
  return (
    <footer className={styles.foot}>
      <div className={`container ${styles.top}`}>
        <div className={styles.brand}>
          <p className={styles.word}>FORGE</p>
          <p className={styles.tag}>The last gym you will ever need.</p>
          <a className={styles.wa} href={waLink()} target="_blank" rel="noopener noreferrer">
            WhatsApp the desk
          </a>
        </div>

        <div>
          <p className={styles.h}>Visit</p>
          <p>
            {site.address.line1}
            <br />
            {site.address.line2}
          </p>
          <p className={styles.meta}>
            {site.hours.weekdays}
            <br />
            {site.hours.sunday}
          </p>
        </div>

        <div>
          <p className={styles.h}>Desk</p>
          <p>
            <a href={`tel:${site.phoneTel}`}>{site.phoneDisplay}</a>
            <br />
            <a href={`mailto:${site.email}`}>{site.email}</a>
          </p>
          <p className={styles.meta}>
            <a href={site.socials.instagram} target="_blank" rel="noopener noreferrer">
              Instagram
            </a>
            <br />
            <a href={site.socials.youtube} target="_blank" rel="noopener noreferrer">
              YouTube
            </a>
          </p>
        </div>

        <nav aria-label="Footer">
          <p className={styles.h}>Map</p>
          <ul className={styles.links}>
            {navLinks.map((l) => (
              <li key={l.href}>
                <Link href={l.href}>{l.label}</Link>
              </li>
            ))}
            <li>
              <Link href="/contact#consult">Consultation</Link>
            </li>
            <li>
              <Link href="/contact#join">Train with us</Link>
            </li>
          </ul>
        </nav>
      </div>

      <div className={`container ${styles.mapWrap}`}>
        <iframe
          title="FORGE Athletic Club on Google Maps"
          src={mapsEmbedSrc}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          className={styles.map}
        />
      </div>

      <div className={`container ${styles.bottom}`}>
        <p>© {new Date().getFullYear()} {site.legalName}. All rights reserved.</p>
        <p>Mahoba · Built for the work, not the feed.</p>
      </div>
    </footer>
  );
}
