import img from '../assets/imagenes/tienda_web.jpg';

export function Home() {
  return (
    <>
      <main className="main">
        <section className="home" id="home">
          <div className="home__container container grid">
            <div className="home__img-bg">
              <img src={img} alt="" className="home__img" />
            </div>

            <div className="home__social">
              <a href="https://www.facebook.com/" target="_blank" className="home__social-link">
                FB
              </a>
              <a href="https://twitter.com/" target="_blank" className="home__social-link">
                Twitter
              </a>
              <a href="https://www.instagram.com/" target="_blank" className="home__social-link">
                IG
              </a>
            </div>

            <div className="home__data">
              <h1 className="home__title">¡Descubre lo nuevo!</h1>
              <p className="home__description">
                Encuentra los mejores productos y las últimas tendencias en moda masculina.
              </p>
              <span className="home__price">Desde $10</span>

              <div className="home__btns">
                <a href="#" className="button button--lightB button--small">
                  Ver más
                </a>

                <button className="button home__button">Comprar ahora</button>
              </div>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
