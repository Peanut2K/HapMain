import { useRef, useEffect } from "react"
import './Slide.css';

export default function Slide() {
    const ref = useRef(null)

    useEffect(() => {
        if (ref.current) {
            ref.current.scrollTo({ left: 0, behavior: "smooth" })
        }
    }, [])

    return (
        <div id="example">
            <h2>Slide &rarr;</h2>
            <ul ref={ref}>
                <li id="pic1" className="ct" style={{ }}> </li>
                <li id="pic2" className="ct" style={{ }}></li>
                <li id="pic3" className="video-bg" style={{ }}>
                    <video id="myVideo" className="vid" playsInline preload="metadata" autoPlay muted loop>
                    <source src="/punc1.mp4" type="video/mp4" />
                    Your browser does not support the video tag.
                    </video>
                </li>
                <li id="pic4" className="ct" style={{ }}></li>
                <li id="pic5" className="ct" style={{ }}></li>
                <li id="pic6" className="ct" style={{ }}></li>
            </ul>
        </div>
    )
}