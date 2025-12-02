import { useRef, useEffect, useState } from "react";

import './Slide.css';

export default function Slide() {
    const ref = useRef(null)
    const [isDragging, setIsDragging] = useState(false);
    const [startX, setStartX] = useState(0);
    const [scrollLeft, setScrollLeft] = useState(0);

    

    useEffect(() => {
        const slider = ref.current;
    
        const handleMouseDown = (e) => {
          setIsDragging(true);
          setStartX(e.pageX - slider.offsetLeft);
          setScrollLeft(slider.scrollLeft);
        };
    
        const handleMouseLeave = () => setIsDragging(false);
        const handleMouseUp = () => setIsDragging(false);
    
        const handleMouseMove = (e) => {
          if (!isDragging) return;
          e.preventDefault();
          const x = e.pageX - slider.offsetLeft;
          const walk = (x - startX) * 1.5;
          slider.scrollLeft = scrollLeft - walk;
        };
    
        slider.addEventListener("mousedown", handleMouseDown);
        slider.addEventListener("mouseleave", handleMouseLeave);
        slider.addEventListener("mouseup", handleMouseUp);
        slider.addEventListener("mousemove", handleMouseMove);
    
        return () => {
          slider.removeEventListener("mousedown", handleMouseDown);
          slider.removeEventListener("mouseleave", handleMouseLeave);
          slider.removeEventListener("mouseup", handleMouseUp);
          slider.removeEventListener("mousemove", handleMouseMove);
        };
      }, [isDragging, startX, scrollLeft]);

    return (
        <div id="example">
            <h2>Slide &rarr;</h2>
            <ul ref={ref}>
                <li id="pic1" className="ct" style={{ }}> </li>
                <li id="pic2" className="ct" style={{ }}></li>
                <li id="pic3" className="ct" style={{ }}></li>
                <li id="pic4" className="ct" style={{ }}></li>
                <li id="pic5" className="ct" style={{ }}></li>
                <li id="pic7" className="ct" style={{ }}></li>
                {/* <li id="pic7" className="video-bg" style={{ }}>
                    <video id="myVideo" className="vid" playsInline preload="metadata" autoPlay muted loop>
                    <source src="/bamc2.MOV" type="video/mp4" />
                    Your browser does not support the video tag.
                    </video>
                </li> */}
                <li id="pic6" className="ct" style={{ }}></li>
            </ul>
        </div>
    )
}