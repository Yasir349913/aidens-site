import { videos } from "../data/videos";

export default function Videos() {
  return (
    <div className="videos">
      {videos.map((v) => (
        <div key={v.id} className={`vid ${v.kind}`}>
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${v.id}`}
            title={v.title}
            loading="lazy"
            allow="accelerometer; encrypted-media; picture-in-picture"
            allowFullScreen
          />
        </div>
      ))}
    </div>
  );
}
