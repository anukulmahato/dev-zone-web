
import "./Topbar.css"

const Topbar = () => {
  return (
    <div className="topbar_area">
        <div className="container">
            <div className="topbar">
                <div className="tb_left">
                    <div className="l_icon_box">
                        <i class="fa-solid fa-phone"></i>
                        <span>+880 1818 3031 04 (whatsapp)</span>
                    </div>
                    <div className="r_icon_box">
                        <i class="fa-solid fa-envelope"></i>
                        <span>info@devzone.com.bd</span>
                    </div>
                </div>
                <div className="tb_right">
                    <div className="icon_box">
                        <i class="fa-solid fa-user"></i>
                        <span>Anukul Mahato</span>
                    </div>
                    <div className="sc_button">
                        <button><i class="fa-brands fa-youtube"></i> <span>Subscribe</span>  </button>
                    </div>
                </div>
        </div>
        </div>
    </div>
  )
}

export default Topbar



