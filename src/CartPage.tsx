import { useNavigate } from "react-router-dom"
import { useContext } from "react";
import { DataContext,DispatchContext  } from "./ProductsContext";



function CartPage(){
    const navigate = useNavigate();
     
  const products = useContext(DataContext);
  const dispatch = useContext(DispatchContext);
  

  const cart=products?.cart || []

  

    return(
        <div>
           <button className="backbtn" onClick={() => navigate(-1)}>Back</button>
            <div>
            {cart.length===0 ?(
              <p>Pustoy</p>
            ):(
              <div className="CartMap">{cart.map((item: any, i: number) => (
            <div key={i}   className="pCart2">
              <img src={item.image} alt={item.title} className="pCart2img" />
              <div>
                <h4 className="cart-title">{item.title}</h4>
                <p className="cart-price">${item.price}</p>
                
              </div>
              
            </div>
          ))}</div>
            )}
      
     

      
      </div>
        </div>
    )
}

export default CartPage









