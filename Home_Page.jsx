import React from 'react'
function Home_Page() {
    return (
        <div>
            <div className="container-fluid p-0 hero-section" id="home">
                <div className="hero-image hero-left"></div>
                <div className="hero-image hero-right"></div>

                <div className="hero-text">
                    <h1>
                        Where <span>STYLE</span> meets <br />
                        <span>INSPIRATION</span> & <span>TRENDS</span>
                    </h1>
                    <p>Fashion that stands the test of time</p>
                    <button className="btn-brand">Explore Collection</button>
                </div>
            </div>


            <div className="container mt-5">
                <div className="row justify-content-center">
                    <div className="col-lg-11">

                        <div className="seller-wrapper position-relative">

                            <div className="seller-bg"></div>

                            <div className="seller-content">
                                <h1>Summer Collection</h1>
                                <p>
                                    This Summer Collection is made for bold moves and cool comfort.
                                    Featuring breathable fabrics and relaxed silhouettes.
                                    Vibrant shades and modern designs elevate everyday outfits.
                                    Ideal for streetwear looks and casual hangouts.
                                    Stay fresh even in rising temperatures.
                                    Own the season with confident summer style.
                                </p>
                                <button className="btn-brand">SHOP NOW</button>
                            </div>

                        </div>

                    </div>
                </div>
            </div>

        </div>



    )
}

export default Home_Page
