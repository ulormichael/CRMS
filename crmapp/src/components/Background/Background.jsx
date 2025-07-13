import './Background.css'
import video1 from '../../Assets/video1.mp4'
import photo1 from '../../Assets/photo1.jpg'
import photo2 from '../../Assets/photo2.jpg'
import photo3 from '../../Assets/photo3.jpg'
import photo4 from '../../Assets/photo4.jpg'
const Background = ({playStatus,bannerCount}) => {
    if (playStatus) {
        return (
            <video className='background fade-in' autoPlay loop muted>
                <source src={video1} type='video/mp4' />
            </video>
        )
    }
    else if(bannerCount===0)
    {
        return <img src={photo1} className='background fade-in' alt="" />
    }
    else if(bannerCount===1)
    {
        return <img src={photo2} className='background fade-in' alt="" />
    }
    else if(bannerCount===2)
    {
        return <img src={photo3} className='background fade-in' alt="" />
    }
    else if(bannerCount===3)
    {
        return <img src={photo4} className='background fade-in' alt="" />
    }
}


export default Background;
  
