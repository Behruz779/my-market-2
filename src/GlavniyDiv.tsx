
import { useEffect, useState } from "react";
import { Carousel } from 'antd';


function GlavniyDiv() {
    const [products, setProducts] = useState<Product[]>([]);
    return (
        <div><div className=" GlavniyDiv">


        <div className="divCarousel">
          <Carousel autoplay>
            <div>
              <img src="/wp11711995-clothes-4k-wallpapers.jpg"
                alt="Banner 1"
                style={{ width: "100%", height: "450px", objectFit: "cover" }}
              />
            </div>
            <div>
              <img src="/wp14058778-clothes-4k-wallpapers.jpg"
                alt="Banner 2"
                style={{ width: "100%", height: "450px", objectFit: "cover" }} />
            </div>
            <div>
              <img src="/wp14058774-clothes-4k-wallpapers.jpg"
                alt="Banner 3"
                style={{ width: "100%", height: "450px", objectFit: "cover" }} />
            </div>
            <div>
              <img src="/wp14058728-clothes-4k-wallpapers.jpg"
                alt="Banner 4"
                style={{ width: "100%", height: "450px", objectFit: "cover" }} />
            </div>
          </Carousel>

        </div>
        <div className="Home">
          {Array.isArray(products) &&
            products.map((p) => (

              <div className="card" key={p.id}>
                <div className="card__shine"></div>
                <div className="card__glow"></div>
                <div className="card__content">
                  <div className="card__badge">NEW</div>
                  <div style={{ backgroundColor: "#a78bfa", width: '100%' }} className="card__image"><img src={p.image} alt={p.title} /></div>
                  <div className="card__text">
                    <p className="card__title">Premium Design <br />{p.title}</p>
                    <p className="card__description">Stylish and durable product,<br /> perfect for everyday use.</p>
                  </div>
                  <div className="card__footer">
                    <div className="card__price">${p.price}</div>
                    <div className="card__button">
                      <svg height="16" width="16" viewBox="0 0 24 24">
                        <path
                          strokeWidth="2"   
                          stroke="currentColor"
                          d="M4 12H20M12 4V20"
                          fill="currentColor"
                        ></path>
                      </svg>
                    </div>
                  </div>
                </div>
              </div>


            ))}
        </div>


      </div></div>
    )
}

export default GlavniyDiv