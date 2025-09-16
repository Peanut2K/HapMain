import { useEffect } from 'react';
import { motion } from "motion/react"

import './Gallery.css';
import Slide from "./Slide";

function Gallery() {
    

    useEffect(() => {
        scroll(
          motion(".progress", { scaleX: [0, 1] }, { ease: "linear" })
        );
    
        const sections = document.querySelectorAll(".img-container");
        sections.forEach((section) => {
          const header = section.querySelector("h2");
          scroll(motion(header, { y: [-400, 400] }, { ease: "linear" }), {
            target: header,
          });
        });
      }, []);

    useEffect(() => {
        const observer = new IntersectionObserver((entries) => { 
            entries.forEach(entry => {
                console.log(entry);
                if(entry.isIntersecting) {
                    entry.target.classList.add('visible');
                }else{
                    entry.target.classList.remove('visible');
                }
            });
        });
        
        const hiddenElements = document.querySelectorAll('.hidden');
        hiddenElements.forEach((element) => observer.observe(element));
    }, []);
return (
    <>
    <div className="gallery" >
        <div className="container">
            <div className="image-wrapper content hidden" id="img-top-left">
                <img src="/CT4.jpg" alt=""  style={{ transform: "scale(1.2)", transformOrigin: "center" }}/>
            </div>
            <div className="image-wrapper content hidden" id="img-top-right">
                <img src="/CT2.jpg" alt=""  />
            </div>
            <div className="image-wrapper content hidden" id="img-bottom-left">
                <img src="/CT8.jpg" alt=""  />
            </div>
            <div className="image-wrapper content hidden" id="img-bottom-right">
                <img src="/CT3.jpg" alt="" />
            </div>
            <div className="text-container hidden" id="center" style={{fontWeight:""}}>
                <p>Wishing you a day filled with love, laughter, and the joy of knowing how much you’re loved. Happy Birthday!</p> 
            </div>
        </div>
        
        <div className="vid-co">
            <label>ไม่ตั้งใจประชุมไง ฟ้องพี่ต้นละ</label>
            {/* <li id="pic" className="ct" style={{ }}></li> */}
            <video id="myVideo" className="vid" playsInline preload="metadata" autoPlay muted loop>
            <source src="/CTC.mp4" type="video/mp4" />
            Your browser does not support the video tag.
            </video>
        </div>
        
        
        <div className="Slide">
        <Slide />
        <h3>โตแล้วเด้อ ดูแลตัวเองได้แล้วเย่</h3>
        </div>

    </div>

</>
    
);
}

export default Gallery;