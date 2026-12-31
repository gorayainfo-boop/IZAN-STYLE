/** Skeleton loading state while a page streams in. */
export default function Loading() {
  return <section className="section wrap" aria-busy="true" aria-label="Cargando">
    <div className="skel skel-title" />
    <div className="grid" style={{ marginTop: 28 }}>
      {Array.from({ length: 8 }).map((_, i) => (
        <div key={i} className="skel-card">
          <div className="skel skel-media" />
          <div className="skel skel-line" style={{ width: "82%" }} />
          <div className="skel skel-line" style={{ width: "46%" }} />
        </div>))}
    </div>
  </section>;
}
