import Link from "next/link";

export default async function LoadmapPage() {
  const res = await fetch(`http://localhost:9999/loadmap`, { next: { revalidate: 0 } });
  const loadmapData = await res.json(); //json->object


  return (
    <>
      <h2>프론트엔드 개발자 로드맵</h2>

      <hr />

      <ul className="list_group list-unstyled">
        {
          loadmapData.map(t => {
            return (
              <li key={t.id} className="list_group_item mb-2">
                <Link href={`/loadmap/${t.id}`}>{t.title}</Link>
              </li>
            );
          })
        }
      </ul>
    </>
  );
}