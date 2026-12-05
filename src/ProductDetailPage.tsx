import { useContext, useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { DataContext, DispatchContext } from "./ProductsContext";
import type { IProduct } from "./Type";
import Footer from "./Footer";

function ProductDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const data = useContext(DataContext);
  const dispatch = useContext(DispatchContext);

  const [products, setProducts] = useState<IProduct[]>([]);
  const [loading, setLoading] = useState<boolean>(false);

  const contextProducts: IProduct[] = data?.products || [];
  const cart: IProduct[] = data?.cart || [];


  useEffect(() => {
    if (contextProducts.length === 0) {
      setLoading(true);
      fetch("https://fakestoreapi.noksha.dev/api/products")
        .then((res) => res.json())
        .then((json) => {
          console.log("API response:", json);
          const list: IProduct[] = json.data || json;
          setProducts(list);
          if (dispatch) {
            dispatch({ type: "SET_PRODUCTS", data: list });
          }
        })
        .catch((error) => console.error("Error fetching products:", error))
        .finally(() => setLoading(false));
    }
  }, [contextProducts.length, dispatch]);

  const allProducts = contextProducts.length > 0 ? contextProducts : products;

  const product = allProducts.find(
    (item: IProduct) => String(item._id) === String(id)
  );

  const handleAddToCart = () => {
    if (product && dispatch) {
      dispatch({ type: "ADD", data: product });
    }
  };

  if (loading) {
    return <p>Loading...</p>;
  }

  if (!product) {
    return (
      <div>
        <button className="backbtn" onClick={() => navigate(-1)}>
          Back
        </button>
        <p>Product net.</p>
      </div>
    );
  }

  return (
    <div className="ProductdetailDiv">
      <div className="detailPage">

        <button className="backbtn" onClick={() => navigate(-1)}>
          🗙
        </button>
        <div className="detailCard">
          <img
            src={product.image}
            alt={product.title}
            className="detailImg"
          />

          <div className="detailInfo">
            <h1 className="detailTitle">{product.title}</h1>
            <p className="card__description">Stylish and durable product, perfect for everyday use. Lorem ipsum dolor sit, amet consectetur adipisicing elit. Quidem temporibus ipsam modi itaque, consequatur ad, culpa earum vitae perspiciatis debitis tur doloremque necessitatibus.</p>
            <p className="detailPrice">
              <b>Price:</b> ${product.price}
            </p>
            {cart.map((item: IProduct) => (                                                                       
                                <p className="cart-quantity3">Count:{item.quantity || 1}</p>

                          ))}

            <button className="addDetailBtn" onClick={handleAddToCart}>
              Add to Cart
            </button>

          </div>

        </div>
      </div>
      <Footer />
    </div>

  );
}

export default ProductDetailPage;