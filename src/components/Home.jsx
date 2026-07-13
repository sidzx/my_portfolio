import React from 'react'
import './style.css'
import profile from "../assets/pic-Photoroom.png"
import ixcloud from "../assets/ixcloud.png"
import react from "../assets/React.webp"
import angular from "../assets/angular.webp"
import bootsrap from "../assets/bootstrap.png"
import python from "../assets/python.png"
import javascript from "../assets/javascript.jpeg"
import node from "../assets/node.png"
import express from "../assets/express.png"
import mongodb from "../assets/mongodb.png"
import aws from "../assets/aws.png"
import github from "../assets/github.png"
import About from './About'

const skills = [
    [react, '200px'], [angular, '250px'], [bootsrap, '270px'], [javascript, '250px'], [python, '180px'],
    [node, '170px'], [express, '270px'], [mongodb, '200px'], [aws, '210px'], [github, '250px']
]

function SectionLabel({ children }) {
    return <div className='p-5'>
        <span style={{ backgroundColor: '#d64838', width: '20px', height: '20px', display: 'inline-block', borderRadius: '5px' }} />
        <span className='mx-3' style={{ fontSize: '25px', fontFamily: 'Germania One' }}>{children}</span>
    </div>
}

function Home() {
    return <>
        <section id='home' style={{ height: '90dvh', backgroundColor: '#f5d7d3' }}>
            <div className='text-center d-flex flex-column justify-content-center align-items-center' style={{ zIndex: 1, position: 'relative', alignItems: 'center' }}>
                <span className='mt-4 p-0'>
                    <span style={{ fontSize: '35px', fontFamily: 'Dancing Script', fontWeight: 600, lineHeight: 1 }}>
                        Hey there !! I&apos;m Sidharth, I <span style={{ fontFamily: 'Dancing Script', color: '#d64838' }}>create & develop</span> web applications
                    </span>
                    <br />
                    <span style={{ fontSize: '130px', fontFamily: 'Source Sans 3,sans-serif', fontWeight: 500, lineHeight: 1 }}>
                        FS <span style={{ color: '#d64838' }}>DEVELOPER</span>
                    </span>
                </span>
                <div style={{ zIndex: 2, position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, 20%)' }}>
                    <img className='hero-profile-image' style={{ width: '425px' }} src={profile} alt='Sidharth' />
                </div>
            </div>
        </section>

        <About />

        <section className='p-3'>
            <SectionLabel>What do I really do?</SectionLabel>
            <div className='mt-2 p-5' style={{ fontSize: '35px', fontFamily: 'Tagesschrift' }}>
                I build full-stack web apps using the MERN stack and AWS. From crafting clean UIs in React to setting up scalable backends with Lambda and DynamoDB, I focus on delivering seamless, user-friendly experiences.
                <br /><br />
                I&apos;m currently working as a <span style={{ fontFamily: 'Dancing Script' }}>Full Stack Developer</span> at <a style={{ color: '#d64838', textDecoration: 'none' }} href='https://ixcloud.co.uk/'>IXCLOUD</a>, where I build and maintain web applications using React JS and AWS.
            </div>
            <div className='d-flex justify-content-center'><img src={ixcloud} alt='IXCLOUD' /></div>
        </section>

        <section style={{ minHeight: '100dvh' }}>
            <SectionLabel>Area of Expertise</SectionLabel>
            <div className='p-3 d-flex flex-wrap justify-content-evenly gap-4'>
                {skills.map(([source, width], index) => <img key={source} style={{ objectFit: 'contain', width, borderRadius: index === 7 ? '10px' : undefined }} src={source} alt='' />)}
            </div>
        </section>

        <section style={{ minHeight: '100dvh' }}>
            <div className='p-5 text-center'>
                <span style={{ backgroundColor: '#d64838', width: '20px', height: '20px', display: 'inline-block', borderRadius: '5px' }} />
                <span className='mx-3' style={{ fontSize: '25px', fontFamily: 'Germania One' }}>Beyond Code</span>
                <p className='mt-4 mx-auto' style={{ maxWidth: '850px', fontSize: '24px', fontFamily: 'Tagesschrift' }}>
                    I&apos;m also an astrophysics enthusiast, fascinated by the universe and the science behind it. Explore the solar system below.
                </p>
            </div>
            <iframe title='NASA Solar System' style={{ display: 'block', width: '100%', height: '75dvh', border: 0 }} src='https://eyes.nasa.gov/apps/solar-system/#/home?rate=0&time=2026-05-23T07%3A38%3A25.708+00%3A00&interactPrompt=true' allowFullScreen />
        </section>
    </>
}

export default Home