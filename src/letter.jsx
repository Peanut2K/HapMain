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
            <p className="Head">To N&apos;Bam 💌</p>
            <p className="text">Yo เจ้าแบม พี่ก้มีของขวัญเล็กๆน้อยๆให้เหมือนกัน 252525 ก้ขออวยพรให้มีความสุขทั้งปี ยิ้มเยอะๆ และก้มีแฟนคนโปรดไวๆ 2522552 มีเรื่องอะไรก้ทักมาคุยได้โลดดดด</p>
            <p className="Foot">P&apos;Oat</p>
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
            <p className="text">แฮปน้องแบมขอให้เป็นลูกที่ดีของแม่พ่อ หลานที่ดีของปู่ ย่า ใครเห็นใครรัก ใครเห็น ใครชอบ มีแฟนในเร็ววัน พบความรักที่ดี</p>
            <p className="Foot">P&apos;Chat</p>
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
