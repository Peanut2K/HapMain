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
      <div><h2>Happy Birthday 🍰</h2></div>
      <div className="paper">
        <div className="section top-section">
          <div className="content">
            <p className="Head">To Jao PunPun</p>
            <p className="text">แฮปปรี้ๆ PunPun's Day 19 แร้ว ขอให้ปีนี้เป็นปีที่ดีมากๆเด้อไว้ไปเที่ยวด้วยกันที่นัดไม่ล่มนะ 22552252 อยู่จีนเดะก้คงลืมพี่ๆละเส้า กลับมาจีนครั้งหน้าเดะเลี้ยงข้าวมา =^=</p>
            <p className="Foot">Oat</p>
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
            <p className="text">HBD ปันปัน 🎉 รอบที่สามเอาให้แม่ดูด้วย แฮปสาวจีนขอให้เติบโตเป็นลูกที่ดีของคุณแม่ Python A, Cal A ใช่ชีวิตที่จีนแบบแฮปปี้กินบุฟเฟ่เบิ้มๆ จุใจๆ กลับจีนรอบหน้ารอเจอค่ายยุธ☠️</p>
            <p className="Foot">Chat</p>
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
