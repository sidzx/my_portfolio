import React from 'react'
import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';

import './style.css'

function Bar() {
    return (
        <>
            <Navbar expand="lg" 
             style={{
              color:"black",
              backgroundColor:"#f5d7d3"
               
              }}
            >
                <Container>
                    <Navbar.Brand
                        style={{
                            fontFamily: "Germania One",
                            fontSize:"40px",
                            color:"black"
                    
                        }}  
                    href="/#home">Sidharth P V</Navbar.Brand>
                <Navbar.Toggle className='hamburger' aria-controls="basic-navbar-nav" />
                <Navbar.Collapse id="basic-navbar-nav" className='text-center'
                style={{
                    border:"0px",
                    color:"black"
                }}
                >

                    <Nav className="ms-auto ">
                        <Nav.Link className='link1' href="/#home"
                        style={{
                            fontSize:"30px",
                            color:"black",
                            
                        }}>Home</Nav.Link>
                        <Nav.Link
                         style={{
                            fontSize:"30px",
                             color:"black"
                        }} 
                        className='link1' href="/#about">About</Nav.Link>
                        <Nav.Link  className='link1'href="/project"
                         style={{
                            fontSize:"30px",
                             color:"black"
                        }}>Project</Nav.Link>
                        <Nav.Link className='link1' href="/contact"
                         style={{
                            fontSize:"30px",
                             color:"black"
                        }}>Contact</Nav.Link>


                    </Nav>
                </Navbar.Collapse>
            </Container>
        </Navbar >

        </>
    )
}

export default Bar