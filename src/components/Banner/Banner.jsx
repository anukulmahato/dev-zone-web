
import "./Banner.css"
import BannerContent from "./BannerContent/BannerContent"
import BannerImage from "./BannerImage/BannerImage"

const Banner = () => {
  return (
    <>
      <div className="hero_section">
        <div className="container">
          <div className="banner">
            <BannerContent />
            <BannerImage />
          </div>
        </div>
      </div>
    
    </>
  )
}

export default Banner