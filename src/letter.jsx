import { useState, useEffect } from 'react';
import './letter.css';

const Letter = () => {
  const [letterContainerHeight] = useState("600px");
  const [middleStyle, setMiddleStyle] = useState({
    opacity: 0,
    transform: "rotateX(-180deg) translateY(200px)",
  });
  const [bottomStyle, setBottomStyle] = useState({
    opacity: 0,
    transform: "rotateX(-180deg) translateY(200px)",
  });

  useEffect(() => {
    setMiddleStyle({
      opacity: 1,
      transform: "rotateX(0deg) translateY(200px)",
    });

    setBottomStyle({
      opacity: 1,
      transform: "rotateX(0deg) translateY(200px)",
    });
  }, []);

  return (
    <>
    <div
      className="letter-container"
      style={{
        height: letterContainerHeight,
        transition: 'height 1s ease',
      }}
    >
      <div><h2 className="Happy">Happy Birthday 🍰</h2></div>
      <div className="paper">
        <div className="section top-section">
          <div className="content">
            <p className="Head">To I'Praewa 💌</p>
            <p className="text">Yooo ว่าไง ให้จดหมายนี้เป็นตัวแทนคำอวยพรวันเกิดละกัร :) ก้ขอให้เป็นปีที่ดีและมีความสุขมากๆเด้อ มีอะไรก้ทักมาได้เสมอตลอด 24/7 252525 ไว้เจอกัน =^=</p>
            <p className="Foot">P'Oat</p>
          </div>
        </div>

        <div
          className="section middle-section"
          style={{
            ...middleStyle,
            transition: 'all 2.5s ease',
          }}
        >
          <div className="content">
            <p className="text">แฮปปี้พราววาเดย์ ขอให้ปีนี้เป็นปีที่ดี ปี 1 ครั้งนี้ เป็นในแบบที่หวังตั้งใจ เจอเพื่อนใหม่ดี ๆ และมีความสุขตลอดทั้งปีเลย ที่สำคัญขอให้สุขภาพแข็งแรงด้วย จะทำอะไรก็ขอให้สมหวังตั้งใจ ไว้ไปเที่ยวด้วยกันอีก อิอิ มิสยู้วววววว</p>
            <p className="Foot">P'Daw</p>
          </div>
        </div>

        <div
          className="section bottom-section"
          style={{
            ...bottomStyle,
            transition: 'all 5s ease',
          }}
        >
          <div className="content">
            <p className="Bless">Last but not least, I want to thank you, my dearest Nong, for always being by my side. May life bring you endless joy, love, and success in everything you do. You truly deserve the best this world has to offer!</p>
          </div>
        </div>
      </div>
    </div>
    </>
  );
};

export default Letter;
