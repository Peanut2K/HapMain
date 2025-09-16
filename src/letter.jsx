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
            <p className="Head">To N&apos;Cartoon 💌</p>
            <p className="text">Yo มาอวยพรให้ละ 525252 พอดีติดสอบนิดโหน่ย ก้วันเกิดปีนี้ขอให้มีความสุขมากๆเด้ออ แข็งแรงๆ เฮงๆรวยๆ มีอะไรก้มาคุยกะพี่ๆดั้ย 20 แล้วนี้น่าจะดูแลตัวเองได้แล้วเนาะ :)</p>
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
            <p className="text">やあ！元気？今年もたくさんの素晴らしい経験がありますように。仕事でも祝福がありますように。君の努力と決意は、いつか必ず報われると信じてるよ。</p>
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
