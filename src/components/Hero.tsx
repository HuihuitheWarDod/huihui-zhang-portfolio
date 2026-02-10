import { useEffect, useState } from 'react'
import styles from './Hero.less'

export default function Hero() {
	const [isVisible, setIsVisible] = useState(false)

	useEffect(() => {
		setIsVisible(true)
	}, [])

	return (
		<section
			className={`${styles.hero} ${isVisible ? styles.visible : ''}`}
		>
			<div className={styles.container}>
				<div className={styles.content}>
					<h1 className={styles.title}>
						<span className={styles.hello}>你好，我是</span>
						<span className={styles.name}>Huihui Zhang</span>
					</h1>
					<p className={styles.subtitle}>
						UI/UX 设计师与开发者 |
						拥有前端、3D建模和架构设计的丰富经验
					</p>
					<div className={styles.cta}>
						<button className={styles.primaryBtn}>查看作品</button>
						<button className={styles.secondaryBtn}>联系我</button>
					</div>
				</div>

				<div className={styles.decoration}>
					<div className={styles.circle1}></div>
					<div className={styles.circle2}></div>
					<div className={styles.blob}></div>
				</div>
			</div>
		</section>
	)
}
