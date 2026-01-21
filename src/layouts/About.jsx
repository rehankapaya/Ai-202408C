import React from 'react'
import NavbarComponent from '../component/NavbarComponent'
import Footer from '../component/Footer'

export default function About() {
    return (
        <div >
            <NavbarComponent />

            <h1 style={{margin:"140px 0px"}}>About</h1>
            <p>Lorem ipsum dolor sit amet consectetur, adipisicing elit. Doloribus corrupti magni libero ab. Dolorem labore eius reprehenderit voluptatum laboriosam quas exercitationem, laudantium quos et commodi deserunt corporis nam, dolorum necessitatibus.</p>
            <Footer />
        </div>
    )
}
