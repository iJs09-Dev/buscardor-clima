import video from '../../assets/videos/weather_background_optimized_720p.mp4'
import styles from './backgroundVideo.module.css'

export default function backgroundVideo() {
  return (
    <div className={styles.background}>
        <video 
            className={styles.video}
            autoPlay
            loop
            muted
            playsInline
        >
            <source src={video} type="video/mp4" />
        </video>

        <div className={styles.overlay}></div>
    </div>
  )
}
