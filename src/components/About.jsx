import React from 'react'
import "./style.css"
// import bg from '../assets/bg.png'

function About() {
  return (

<>
<section id="about" className='g-0 py-5'>
  <h2
  className=''
  style={{
    fontFamily: "Germania One",
    fontSize:"50px",
    color:"black",
    textAlign:"center"
  }}
  >About Me</h2>
  <p
  className='container mt-5'
  style={{
    color:"black",
    fontFamily: "Lilita One",
    fontWeight: "400",
    fontStyle: "normal",
    fontSize: "20px"
  }}>
  "I'm a passionate MERN stack developer with a strong foundation in web development. I love building interactive, scalable applications and contin uously improving my skills in frontend and backend technologies."
  </p>
  

</section>
</>
  
  )
}

export default About