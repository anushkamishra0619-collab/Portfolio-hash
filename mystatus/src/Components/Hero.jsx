import { useEffect, useRef } from "react";
import { profile, typingWords } from "../data";
import useTyping from "../useTyping";

export default function Hero() {
  const typed = useTyping(typingWords);
  const portraitRef = useRef(null);

  useEffect(() => {
    const canvas = portraitRef.current;
    const context = canvas?.getContext("2d");

    if (!canvas || !context) {
      console.error("Could not initialize the portrait canvas.");
      return;
    }

    const image = new Image();
    image.onload = () => {
      const width = 96;
      const height = 120;
      const aspectRatio = width / height;
      let sourceX = 0;
      let sourceY = 0;
      let sourceWidth = image.naturalWidth;
      let sourceHeight = image.naturalHeight;

      if (sourceWidth / sourceHeight > aspectRatio) {
        sourceWidth = sourceHeight * aspectRatio;
        sourceX = (image.naturalWidth - sourceWidth) / 2;
      } else {
        sourceHeight = sourceWidth / aspectRatio;
        sourceY = (image.naturalHeight - sourceHeight) * 0.16;
      }

      canvas.width = width;
      canvas.height = height;
      context.imageSmoothingEnabled = true;
      context.imageSmoothingQuality = "high";
      context.drawImage(
        image,
        sourceX,
        sourceY,
        sourceWidth,
        sourceHeight,
        0,
        0,
        width,
        height,
      );
    };
    image.onerror = () => {
      console.error(`Could not load the portrait image: ${profile.photo}`);
    };
    image.src = profile.photo;

    return () => {
      image.onload = null;
      image.onerror = null;
    };
  }, []);

  return (
    <section id="home" className="hero">
      <div className="hero-text">
        <p className="kicker">Web Developer · CSE student</p>
        <h1>Hi, I'm {profile.name}.</h1>
        <h1 className="muted">
          I build <span className="typed-phrase">{typed}</span>
          <span className="caret" />
        </h1>
      </div>
      <div className="avatar">
        <canvas ref={portraitRef} role="img" aria-label={profile.full} />
      </div>
    </section>
  );
}