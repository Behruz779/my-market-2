import { useContext } from "react";
import { DataContext, DispatchContext } from "./ProductsContext";
import type { IProduct } from "./Type";
import Footer from "./Footer";
import { IoTrashBinOutline } from "react-icons/io5";
import Header from "./Header";
import { useNavigate } from "react-router-dom";

function CartPage() {
  const data = useContext(DataContext);
  const dispatch = useContext(DispatchContext);
  const cart: IProduct[] = data?.cart || [];
  const navigate=useNavigate()
  const handleRemove = (_id: string | number) => {
    if (dispatch) {
      dispatch({ type: "REMOVE", _id });
    }
  };
  const handleClickPlus = (_id: string | number) => {
    dispatch({
      type: '+',
      _id
    })
  }
  const handleClickMinus = (_id: string | number) => {
    dispatch({
      type: '-',
      _id
    })
  }
const totalPrice = cart.reduce((sum, item) => {
  const price = Number(item.price) || 0;
  const quantity = item.quantity || 1;
  return sum + price * quantity;
}, 0);

  

  return (
    <div className="Diyor">
      <Header/>

      <div>
        {cart.length === 0 ? (
          <p className="PustoyCart">
           <img src="./empty-cart.png" alt="" className="EmptyCart"/>
           <h1 className="Emptytext">Your cart is empty</h1>
           <button onClick={()=>navigate(-1)} className="GoShop">Go Shop</button>
            </p>
        ) : (
          <div className="cartMapG">
            <div className="CartMap">
              {cart.map((item: IProduct) => (
                <div key={item._id} className="pCart2">
                  <img src={item.image} alt={item.title} className="pCart2img2" />
                  <div className="textCart2">
                    <h3>Delivery by <b style={{ color: 'red' }}>My market</b></h3>
                    <h4 className="cart-title2" style={{ color: "black" }}>
                      {item.title}
                    </h4>
                    <p className="cart-price2">
                      <b>Price:</b>${item.price}
                    </p>
                    <div className="CountDivs"> 
                      <button className="PlusBtn" onClick={() => handleClickPlus(item._id)}>+</button>
                      <p className="cart-quantity2"> {item.quantity || 1} </p>
                      <button className="PlusBtn" onClick={() => handleClickMinus(item._id)}>-</button>
                      </div>
                    <button
                      className="removeBtn"
                      onClick={() => handleRemove(item._id)}
                    >
                      <IoTrashBinOutline fontSize={28} />

                    </button>
                  </div>
                </div>
              ))}
            </div>
           <div className="totalPrice">
  <h3>Total Price</h3>
  <p className="totalPriceAll">${totalPrice}</p>
  
</div>
          </div>
        )}
      </div>

      <Footer />
    </div>
  );
}

export default CartPage;