type ImageCardProps = {
  src: string;
  legenda: string;
};

function ImageCard({ src, legenda }: ImageCardProps) {
  return (
    <div style={{ border: "1px solid #ccc", padding: "10px", margin: "10px" }}>
      <img src={src} alt={legenda} style={{ width: "300px" }} />
      <p>{legenda}</p>
    </div>
  );
}

export default ImageCard;