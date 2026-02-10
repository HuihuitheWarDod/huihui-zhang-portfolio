import styles from './Footer.less'

export default function Footer() {
	const currentYear = new Date().getFullYear()

	return (
		<footer className={styles.footer}>
			<div className={styles.container}>
				<div className={styles.content}>
					<div className={styles.brand}>
						<h3 className={styles.brandName}>Huihui Zhang</h3>
						<p className={styles.brandDesc}>
							创意设计师与开发者，专注于打造优秀的用户体验和视觉设计。
						</p>
					</div>

					<div className={styles.links}>
						<div className={styles.linkGroup}>
							<h4 className={styles.groupTitle}>导航</h4>
							<ul>
								<li>
									<a href="#portfolio">作品集</a>
								</li>
								<li>
									<a href="#about">关于我</a>
								</li>
								<li>
									<a href="#resume">简历</a>
								</li>
								<li>
									<a href="#contact">联系</a>
								</li>
							</ul>
						</div>

						<div className={styles.linkGroup}>
							<h4 className={styles.groupTitle}>社交</h4>
							<ul>
								<li>
									<a href="#">Twitter</a>
								</li>
								<li>
									<a href="#">GitHub</a>
								</li>
								<li>
									<a href="#">LinkedIn</a>
								</li>
								<li>
									<a href="#">Dribbble</a>
								</li>
							</ul>
						</div>

						<div className={styles.linkGroup}>
							<h4 className={styles.groupTitle}>资源</h4>
							<ul>
								<li>
									<a href="#">博客</a>
								</li>
								<li>
									<a href="#">工具</a>
								</li>
								<li>
									<a href="#">灵感库</a>
								</li>
								<li>
									<a href="#">常见问题</a>
								</li>
							</ul>
						</div>
					</div>
				</div>

				<div className={styles.divider}></div>

				<div className={styles.bottom}>
					<p className={styles.copyright}>
						© {currentYear} Huihui Zhang. 保留所有权利。
					</p>
					<div className={styles.credits}>
						<a href="#">隐私政策</a>
						<span className={styles.separator}>·</span>
						<a href="#">条款与条件</a>
						<span className={styles.separator}>·</span>
						<a href="#">网站地图</a>
					</div>
				</div>
			</div>
		</footer>
	)
}
