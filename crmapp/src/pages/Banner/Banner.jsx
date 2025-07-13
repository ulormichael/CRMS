import './Banner.css'
import arrow_btn from '../../Assets/arrow_btn.gif'
import play_icon from '../../Assets/play_icon.jpg'
import pause_icon from '../../Assets/pause_icon.gif'

const Banner = ({bannerData,setBannerCount,bannerCount,setPlayStatus,playStatus}) => {
  return (
    <div className='Banner'>
      <div className="Banner-text">
            <p>{bannerData.text1}</p>
            <p>{bannerData.text2}</p>
      </div>

    <div className="banner-explore">
          <p>Explore the features</p>
          <img src={arrow_btn} alt="" />
    </div>
    <div className="Banner-dot-play">
          <ul className="Banner-dots">
            <li onClick={()=>setBannerCount(0)} className={bannerCount===0? "banner-dot orange":"banner-dot"}></li>
            <li onClick={()=>setBannerCount(1)} className={bannerCount===1? "banner-dot orange":"banner-dot"}></li>
            <li onClick={()=>setBannerCount(2)} className={bannerCount===2? "banner-dot orange":"banner-dot"}></li>
          </ul>
          <div className="Banner-play">
             <img onClick={()=>setPlayStatus(!playStatus)} src={playStatus?pause_icon:play_icon} alt="" />
             <p>See the video</p>
          </div>
    </div>
    </div>
  )
}
export default Banner;