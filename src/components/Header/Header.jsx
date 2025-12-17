import './Header.css'
import Logo from "./Logo/Logo"
import Menu from "./Menu/Menu"


const Header = () => {
  return (
    <>
    <div className="header_area">
      <div className="container">
        <div className="header">
          <Logo />
          <Menu />
        </div>
      </div>
    </div>
      
    </>
  )
}

export default Header