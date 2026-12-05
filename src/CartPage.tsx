import { useContext } from "react";
import { DataContext, DispatchContext } from "./ProductsContext";
import type { IProduct } from "./Type";
import { FaRegCommentDots } from "react-icons/fa";
import { Link } from "react-router-dom";
import { IoHomeOutline } from "react-icons/io5";
import Footer from "./Footer";
import { IoTrashBinOutline } from "react-icons/io5";


function CartPage() {
  const data = useContext(DataContext);
  const dispatch = useContext(DispatchContext);

  const cart: IProduct[] = data?.cart || [];

  const handleRemove = (_id: string | number) => {
    if (dispatch) {
      dispatch({ type: "REMOVE", _id });
    }
  };

  return (
    <div className="Diyor">
      <header>
        <Link to="/" style={{ display: "flex" }}>
          <div className="icon-uzum">
            <img src="./market2.png" alt="" className="headerimg2" />
          </div>
          <b className="b11">My Market</b>
        </Link>

        <div className="headerPageCart2">
          <Link to="/">
            <IoHomeOutline fontSize={38} color="white" cursor="pointer" />
          </Link>
          <FaRegCommentDots fontSize={35} color="white" cursor="pointer" />
        </div>
      </header>

      <div>
        {cart.length === 0 ? (
          <p>Pustoy</p>
        ) : (
          <div className="cartMapG">
            <div className="CartMap">
              {cart.map((item: IProduct) => (
                <div key={item._id} className="pCart2">
                  <img src={item.image} alt={item.title} className="pCart2img2" />
                  <div className="textCart2">
                    <h3>Delivery by <b style={{color:'red'}}>My market</b></h3>
                    <h4 className="cart-title2" style={{ color: "black" }}>
                      {item.title}
                    </h4>
                    <p className="cart-price2">
                      <b>Price:</b>${item.price}
                    </p>
                    <p className="cart-quantity2">Count: {item.quantity || 1} </p>

                    <button
                      className="removeBtn"
                      onClick={() => handleRemove(item._id)}
                    >
                     <IoTrashBinOutline fontSize={28}/>

                    </button>
                  </div>
                </div>
              ))}
            </div>
            <div className="totalPrice">Hi</div>
          </div>
        )}
      </div>

      <Footer />
    </div>
  );
}

export default CartPage;