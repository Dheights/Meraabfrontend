import OurDreamsVideo from "@/assets/our-dreams.mp4";
import PlayIconSvg from "@/assets/PlayIcon.svg";
import { useEffect, useRef, useState } from "react";
import * as Styles from "./OurDreams.styles";

export const OurDreams = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    if (isPlaying && videoRef.current) {
      videoRef.current.play();
    } else if (!isPlaying && videoRef.current) {
      videoRef.current.pause();
    }
  }, [isPlaying]);
  return (
    <Styles.Container>
      {!isPlaying ? (
        <Styles.Overlay
          onClick={() => setIsPlaying(true)}
          role="button"
          tabIndex={0}
        >
          <Styles.Title>Crafting Dreams, One Story at a Time.</Styles.Title>
          <Styles.PlayIcon src={PlayIconSvg} />
          <Styles.SubTitle>OUR DREAMS</Styles.SubTitle>
        </Styles.Overlay>
      ) : null}

      <Styles.Video
        ref={videoRef}
        src={OurDreamsVideo}
        controls={false}
        autoPlay={isPlaying}
        muted
        onClick={() => setIsPlaying(false)}
      />
    </Styles.Container>
  );
};
