import { MdOutlineShoppingCart } from "react-icons/md";
import { FaSearch } from "react-icons/fa";
import { FaRegCommentDots } from "react-icons/fa";
import { Link } from "react-router-dom";


function Header() {
    return (
        <div><header>
            <Link to={'/'} className="LinkHeader"><div className="icon-uzum">
                <img src="./market2.png" alt="" className="headerimg" />
            </div>
            <b className="b1">MyMarket</b>
            </Link>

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
        </header></div>
    )


}


export default Header