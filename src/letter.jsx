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
            <p className="Head">To I&apos;LoveSong 💌</p>
            <p className="text">Yooo Bro รส ว่าเราก็ไม่ค่อยได้คุยกันเท่าไหร่เลยเนอะ 52525 แต่มึงก้ friendly มากมีคุยกันบ้าง ถึงจะไม่สนิทแต่ก้สบายใจที่จะคุยด้วยนะ =^= ก้ Happy Birthday เว้ยย ขอให้มีความสุขมากๆ ร่ำรวยทั้งเงินทองและความรัก ขอให้เป็นปีที่ดีทั้งปีนี้และปีหน้าเรย เย่ะ</p>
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
            <p className="text">Hbd professional book sales gurl ขอให้มีความสุข ความเจริญ ทำสิ่งใด….สมความปราถนา….ทุกประการ….เทิญ…..มิสยู….เมื่อไหร….นัดกินข้าว….</p>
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
            <p className="Bless">Last but not least, I want to thank you, my dearest friend, for always being by my side. May life bring you endless joy, love, and success in everything you do. You truly deserve the best this world has to offer!</p>
          </div>
        </div>
      </div>
    </div>
    </>
  );
};

export default Letter;
