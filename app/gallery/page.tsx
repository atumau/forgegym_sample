import type { Metadata } from "next";
import GalleryPreview from "@/components/sections/GalleryPreview";
import Results from "@/components/sections/Results";
import Reviews from "@/components/sections/Reviews";

export const metadata: Metadata = {
  title: "Gallery",
  description:
    "Inside FORGE Athletic Club — the floor, the sessions, the transformations, and what members say.",
};

export default function GalleryPage() {
  return (
    <div className="page-shell">
      <div className="container page-hero">
        <p className="page-kicker">Gallery</p>
        <h1 className="page-title">Proof of life on the floor.</h1>
        <p className="page-lead">
          Facilities, sessions, transformations we will sign, and notes from the room. Click any
          frame.
        </p>
      </div>
      <GalleryPreview heading={false} />
      <div id="results">
        <Results />
      </div>
      <div id="reviews">
        <Reviews />
      </div>
    </div>
  );
}
