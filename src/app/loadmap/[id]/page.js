
export default async function LoadmapDetailPage({ params }) {
  const { id } = await params;

  const res = await fetch(`http://localhost:9999/loadmap/${id}`);
  const item = await res.json();

  return (
    <>
      <h2>{item.title}</h2>

      <div>
        <p style={{ whiteSpace: 'pre-wrap' }}>{item.desc}</p>
      </div>
    </>
  )
}