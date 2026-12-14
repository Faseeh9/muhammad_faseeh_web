import { useState, useEffect } from "react";
import { MdArrowOutward } from "react-icons/md";

interface Props {
  image: string;
  alt?: string;
  video?: string;
  link?: string;
}

const WorkImage = (props: Props) => {
  const [isVideo, setIsVideo] = useState(false);
  const [video, setVideo] = useState("");
  const [imageLoaded, setImageLoaded] = useState(true); // Default to true to show immediately
  const [imageError, setImageError] = useState(false);
  
  // Preload image
  useEffect(() => {
    const img = new Image();
    img.src = props.image;
    img.onload = () => setImageLoaded(true);
    img.onerror = () => setImageError(true);
  }, [props.image]);

  const handleMouseEnter = async () => {
    if (props.video) {
      setIsVideo(true);
      const response = await fetch(`src/assets/${props.video}`);
      const blob = await response.blob();
      const blobUrl = URL.createObjectURL(blob);
      setVideo(blobUrl);
    }
  };

  return (
    <div className="work-image">
      <a
        className="work-image-in"
        href={props.link}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={() => setIsVideo(false)}
        target="_blank"
        data-cursor={"disable"}
      >
        {props.link && (
          <div className="work-link">
            <MdArrowOutward />
          </div>
        )}
        {!imageError && (
          <img 
            src={props.image} 
            alt={props.alt} 
            loading="eager"
            style={{ 
              opacity: imageLoaded ? 1 : 0, 
              transition: 'opacity 0.2s ease',
              maxWidth: '100%',
              maxHeight: '400px',
              width: 'auto',
              height: 'auto'
            }}
            onLoad={() => setImageLoaded(true)}
            onError={() => setImageError(true)}
          />
        )}
        {imageError && (
          <div style={{ 
            width: '100%', 
            height: '300px', 
            display: 'flex', 
            alignItems: 'center', 
            justifyContent: 'center',
            background: 'rgba(255,255,255,0.05)',
            borderRadius: '8px',
            color: '#888'
          }}>
            Image not found
          </div>
        )}
        {isVideo && <video src={video} autoPlay muted playsInline loop></video>}
      </a>
    </div>
  );
};

export default WorkImage;
