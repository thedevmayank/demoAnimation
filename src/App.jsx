// import { useRef, useState } from 'react'

// import './App.css'
// import { useGSAP } from '@gsap/react'
// import gsap from 'gsap'

// function App() {
//   let boxRef = useRef();
//   let rotateX = gsap.utils.random(-600, 600, 20)
//   let moveX = gsap.utils.random(-700, 700, 30)
//   let moveY = gsap.utils.random(-500, 500, 20)
//   let [xValue, setXValue] = useState(0);
//   let [rotateXvalue, setRotateXValue] = useState(0);
//   let [yValue, setYValue] = useState(0);


//   useGSAP(() => {
//     gsap.co
//     gsap.to(boxRef.current, {
//       x:xValue,
//       y:yValue,
//       duration: 1,
//       rotate:rotateXvalue
//     }

//     )
//   }, [xValue, rotateXvalue, yValue])


//   return (
//     <>

//       <main>
//         <button onClick={() => {
//           setXValue(moveX)
//           setYValue(moveY)
//           setRotateXValue(rotateX)



//         }}>click me</button>
//         <div ref={boxRef} className="box"></div>
//       </main>


//     </>
//   )
// }

// export default App

import { useRef } from 'react'
import './App.css'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'


function App() {
  let text = "MAYANK"
  // let boxRef = useRef();

  // useGSAP(() => {
  //   gsap.registerPlugin(ScrollTrigger);

  //   gsap.to(boxRef.current, {
  //     x: -400,
  //     rotate: 360,
  //     duration: 1,
 
  //     scrollTrigger: {
  //       trigger: boxRef.current,
  //       start: "top 80%",   // when box enters screen
  //       end: "top 30%",
  //       scrub: true,        // links animation to scroll
  //       markers: true ,
  //            // shows start/end (for learning)
  //     }
  //   });
  // }, []);
const containerRef = useRef();

useGSAP(() => {
  gsap.from(".letter", {
    x: () => gsap.utils.random(-208, 200),
    y: () => gsap.utils.random(-244, 200),
    z: () => gsap.utils.random(-200, 200),
    rotationX: () => gsap.utils.random(-360, 180),
    rotationY: () => gsap.utils.random(-720, 180),
    opacity: 0,
    duration: 1.2,
    ease: "back.out(1.7)",
    stagger: 0.1,
    delay:2
    
  });
}, { scope: containerRef });

  return (
    <>
    <main ref={containerRef}>
  <h1 className='text'>
    {text.split("").map((char, i) => (
      <span key={i} className='letter inline-block'>
        {char}
      </span>
    ))}
  </h1>
</main>
    </>
  )
}

export default App


 {/* <div style={{ height: "100vh" }}>
          <h1>Scroll Down 👇</h1>
        </div>
        <div ref={boxRef} className="box"></div>
        <div style={{ height: "100vh" }}></div> */}