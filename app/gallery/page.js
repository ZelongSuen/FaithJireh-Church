const photos = [
  "/placeholders/chronicle-1.svg",
  "/placeholders/chronicle-2.svg",
  "/placeholders/chronicle-3.svg",
  "/placeholders/chronicle-4.svg",
  "/placeholders/chronicle-1.svg",
  "/placeholders/chronicle-2.svg",
  "/placeholders/chronicle-3.svg",
  "/placeholders/chronicle-4.svg"
];

export default function GalleryPage() {
  return (
    <main className="sanctuary-root">
      <section className="glass-panel section-shell">
        <h1>我们的见证</h1>
        <p className="section-intro">这是教会生活影像画廊，你可后续替换为本地真实照片。</p>
        <div className="gallery-grid">
          {photos.map((src, index) => (
            <article key={`${src}-${index}`} className="gallery-card">
              <img src={src} alt={`教会见证 ${index + 1}`} />
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
