import { Link, useNavigate } from "react-router-dom";
import { MdOutlineShoppingCart } from "react-icons/md";
import { FaSearch } from "react-icons/fa";
import { FaRegCommentDots } from "react-icons/fa";
import { useContext, useEffect, useState } from "react";
import { Carousel } from 'antd';
import {  DispatchContext } from "./ProductsContext.tsx";
import type { IProduct } from "./Type.ts";
import Footer from "./Footer.tsx";

function App() {
  const dispatch = useContext(DispatchContext);
  const navigate = useNavigate();


  const [products, setProducts] = useState<IProduct[]>([]);
  useEffect(() => {
    fetch("https://fakestoreapi.noksha.dev/api/products")
      .then((res) => res.json())
      .then((json) => {
        console.log("API response:", json);
        setProducts(json.data || json);
      })
      .catch((error) => console.error("Error fetching products:", error));
  }, []);
  const handleClick = (e) => {
    dispatch({
      type: 'ADD',
      data: e
    })
  }


  const handleCardClick = (_id: string | number) => {
  navigate(`/product/${_id}`);
};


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
          <FaSearch
            fontSize={30}
            color="white"
            className="searchicon"
            width={100} height={100}
          />
        </div>

        <div className="headerPageCart">
          <Link to="/cart">
            <MdOutlineShoppingCart fontSize={35} color="white" cursor="pointer" />
          </Link>
          <FaRegCommentDots
            fontSize={35}
            color="white"
            cursor='pointer'
          />
        </div>
      </header>

      <div className=" GlavniyDiv">


        <div className="divCarousel">
          <Carousel autoplay>
            <div className="Kars">
              <img src="/wp11711995-clothes-4k-wallpapers.jpg"
                alt="Banner 1"
                style={{ width: "100%", height: "600px", objectFit: "cover",borderRadius:'20px' }}
              />
            </div>
            <div className="Kars">
              <img src="/wp14058778-clothes-4k-wallpapers.jpg"
                alt="Banner 2"
                style={{ width: "100%", height: "600px", objectFit: "cover" ,borderRadius:'20px'}} />
            </div>
            <div className="Kars">
              <img src="/wp14058774-clothes-4k-wallpapers.jpg"
                alt="Banner 3"
                style={{ width: "100%", height: "600px", objectFit: "cover",borderRadius:'20px' }} />
            </div>
            <div className="Kars">
              <img src="/wp14058728-clothes-4k-wallpapers.jpg"
                alt="Banner 4"
                style={{ width: "100%", height: "600px", objectFit: "cover" ,borderRadius:'20px'}} />
            </div>
          </Carousel>

        </div>
        <div className="Home">
          {products &&
            products.map((p, i) => (

              <div className="card" key={i} >
                <div className="card__shine"></div>
                <div className="card__glow"></div>
                <div className="card__content">
                  <div className="card__badge">NEW</div>
                  <div style={{ backgroundColor: "#a78bfa", width: '100%' }} className="card__image"><img src={p.image}
                    onClick={() => handleCardClick(p._id)}
                    alt={p.title} />
                  </div>
                  <div className="card__text" onClick={() => handleCardClick(p._id)}>
                    <p className="card__title">Premium Design Hi<br />{p.title}</p>
                    <p className="card__description">Stylish and durable product,<br /> perfect for everyday use.</p>
                  </div>
                  <div className="card__footer">
                    <div className="card__price">${p.price}</div>
                    <button onClick={() => handleClick(p)} className="card__button">
                      <svg height="28" width="28" viewBox="0 0 24 24">
                        <path
                          strokeWidth="2"
                          stroke="currentColor"
                          d="M4 12H20M12 4V20"
                          fill="currentColor"
                        ></path>
                      </svg>
                    </button>
                  </div>
                </div>
              </div>

            ))}
        </div>

      </div>
              <Footer/>
    </div>
  );
}

export default App;

























