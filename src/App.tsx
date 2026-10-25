

import { FaSearch } from "react-icons/fa";
import { useEffect, useState } from "react";
import { Carousel } from 'antd';

interface Product {
  id: number;
  title: string;
  price: number;
  image: string;
}


function App() {
  const [products, setProducts] = useState<Product[]>([]);

  useEffect(() => {
    fetch("https://fakestoreapi.noksha.dev/api/products")
      .then((res) => res.json())
      .then((json) => {
        console.log("API response:", json);
        setProducts(json.data || json);
      })
      .catch((error) => console.error("Error fetching products:", error));
  }, []);

  return (
    <div>
      <header>
        <div className="icon-uzum">
          <img src="./market2.png" alt="" className="headerimg" />
        </div>
        <b className="b1">My Market</b>
        <div className="searchDiv">
          <input
            className="searchInput"
            type="text"

            placeholder="Search products"
          />
          <FaSearch fontSize={30} color="grey" className="searchicon" />

        </div>

      </header>

      <div className=" GlavniyDiv">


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


      </div>



    </div>
  );
}

export default App;



























//<div key={p.id} className="card">
//          <img src={p.image} alt={p.title} width={100} />
//     <h4 className="titleCard">{p.title} </h4>
//    <p className="priceCard">${p.price}</p>
//    <div className="divinsta">
//     <a href="https://help.instagram.com/155940534568753/" style={{ color: 'red' }}> <FaSquareInstagram fontSize={30} /></a>
//     <a href="https://x.com/?lang=ru"><FaSquareXTwitter fontSize={30} /></a>
//     <a href="https://www.facebook.com/?locale=ru_RU"><FaFacebookSquare fontSize={30} />
//     </a>
//   </div>
//   <br />
//    <button className="btnSave"><b>Add to Card</b></button>
//  </div>//