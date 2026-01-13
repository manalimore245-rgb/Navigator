import React from 'react'

function AboutUs() {
    return (
        <div className="about-section container-fluid p-0">

            <div className="about-philosophy text-center">
                <p className="about-tag">OUR DESIGN PHILOSOPHY</p>
                <h2 className="about-heading">
                    At AND, every piece is designed to be <br />
                    versatile, elegant and empowering — <br />
                    celebrating the contemporary lifestyle <br />
                    of the modern woman.
                </h2>
            </div>

            <div className="container py-5">
                <div className="row align-items-stretch brand-wrapper">

                    <div className="col-lg-6 brand-logo-box d-flex flex-column align-items-center justify-content-center">
                        <h1>AURORA</h1>
                        <h3>Born in India</h3>
                        <p>Est. 1999</p>
                    </div>

                    <div className="col-lg-6 brand-info-box">
                        <p className="brand-subtitle">ABOUT THE BRAND</p>
                        <h2 className="brand-heading">
                            Redefining contemporary <br />
                            style for the urban Indian <br />
                            woman since 1999
                        </h2>
                        <p className="brand-text">
                            AND was born 25 years ago when Anita Dongre recognized the rise
                            in women in the workforce and the lack of diverse options in India
                            for progressive, self-driven and ambitious women.
                            <br /><br />
                            Bridging the gap for the contemporary woman, AND became a
                            trailblazer offering effortless global styles tailored for the
                            urban lifestyle — empowering the cosmopolitan, multi-faceted woman.
                        </p>
                    </div>

                </div>
            </div>

        </div>

    )
}

export default AboutUs
