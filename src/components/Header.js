import { NavLink } from "react-router-dom"
import Logo from "../assets/logo.png"

export const Header = () => {
  return (
    <header>
      <div className="logo_section">
        <span>
          <img src={Logo} alt="Shopping Cart" width="50px"></img>
        </span>
        <span className="logo_text">Shopping Cart</span>
      </div>
      <div>
        <navigation>
          <NavLink className="link_style" to="/">Home</NavLink>
          <NavLink className="link_style" to="/cart">Cart</NavLink>
        </navigation>
      </div>
      <div className="logo_text">
        Cart:2
      </div>
    </header>
  )
}