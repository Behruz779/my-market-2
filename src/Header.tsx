import { FaSearch } from "react-icons/fa";


function header(){
    return(
        <div><header>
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
                  <FaSearch fontSize={30} color="grey" className="searchicon"  />
        
                </div>
        
              </header></div>
    )
}
export default header