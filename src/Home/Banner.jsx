function Banner() {
  return (
    <>
      <div
        id="template-mo-zay-hero-carousel"
        className="carousel slide"
        data-bs-ride="carousel"
      >
        <ol className="carousel-indicators">
          <li
            data-bs-target="#template-mo-zay-hero-carousel"
            data-bs-slide-to={0}
            className="active"
          />
          <li
            data-bs-target="#template-mo-zay-hero-carousel"
            data-bs-slide-to={1}
          />
          <li
            data-bs-target="#template-mo-zay-hero-carousel"
            data-bs-slide-to={2}
          />
        </ol>
        <div className="carousel-inner">
          <div className="carousel-item active">
            <div className="container">
              <div className="row p-5">
                <div className="mx-auto col-md-8 col-lg-6 order-lg-last">
                  <img
                    className="img-fluid"
                    src="./assets/img/banner_img_01.jpg"
                    alt=""
                  />
                </div>
                <div className="col-lg-6 mb-0 d-flex align-items-center">
                  <div className="text-align-left align-self-center">
                    <h1 className="h1 text-success">
                      <b>Discover</b> What's New
                    </h1>
                    <h3 className="h2">Find Your Favorite Products</h3>
                    <p>
                      Explore our latest collection and discover products that
                      match your style and everyday needs. Enjoy shopping with a
                      wide variety of products all in one place.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="carousel-item">
            <div className="container">
              <div className="row p-5">
                <div className="mx-auto col-md-8 col-lg-6 order-lg-last">
                  <img
                    className="img-fluid"
                    src="./assets/img/banner_img_02.jpg"
                    alt=""
                  />
                </div>
                <div className="col-lg-6 mb-0 d-flex align-items-center">
                  <div className="text-align-left">
                    <h1 className="h1 text-success">
                      <b>Quality</b> Meets Style
                    </h1>
                    <h3 className="h2">Something Special for Everyone</h3>
                    <p>
                      From beauty and fragrances to furniture, find carefully
                      selected products that bring quality, style, and
                      convenience to your life.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="carousel-item">
            <div className="container">
              <div className="row p-5">
                <div className="mx-auto col-md-8 col-lg-6 order-lg-last">
                  <img
                    className="img-fluid"
                    src="./assets/img/banner_img_03.jpg"
                    alt=""
                  />
                </div>
                <div className="col-lg-6 mb-0 d-flex align-items-center">
                  <div className="text-align-left">
                    <h1 className="h1 text-success">
                      <b>Shop</b> with Ease
                    </h1>
                    <h3 className="h2">Your Shopping Journey Starts Here</h3>
                    <p>
                      Browse, discover, and add your favorite products to your
                      cart. Enjoy a smooth and simple online shopping
                      experience.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <a
          className="carousel-control-prev text-decoration-none w-auto ps-3"
          href="#template-mo-zay-hero-carousel"
          role="button"
          data-bs-slide="prev"
        >
          <i className="fas fa-chevron-left" />
        </a>
        <a
          className="carousel-control-next text-decoration-none w-auto pe-3"
          href="#template-mo-zay-hero-carousel"
          role="button"
          data-bs-slide="next"
        >
          <i className="fas fa-chevron-right" />
        </a>
      </div>
    </>
  );
}

export default Banner;
