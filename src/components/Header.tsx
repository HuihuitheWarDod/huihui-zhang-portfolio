import styles from './Header.less'

interface HeaderProps {
	activeNav: string
	scrollToSection: (section: string) => void
}

export default function Header({ activeNav, scrollToSection }: HeaderProps) {
	return (
		<header className={styles.header}>
			<div className={styles.container}>
				<div className={styles.logo}>
					<span className={styles.text}>Huihui </span>
					<span className={styles.highlight}>zhang</span>
				</div>

				<nav className={styles.nav}>
					<a
						className={`${styles.navItem} ${
							activeNav === 'portfolio' ? styles.active : ''
						}`}
						onClick={() => scrollToSection('portfolio')}
					>
						作品集
					</a>
					<a
						className={`${styles.navItem} ${
							activeNav === 'about' ? styles.active : ''
						}`}
						onClick={() => scrollToSection('about')}
					>
						关于
					</a>
					<a
						className={`${styles.navItem} ${
							activeNav === 'resume' ? styles.active : ''
						}`}
						onClick={() => scrollToSection('resume')}
					>
						简历
					</a>
					<a
						className={`${styles.navItem} ${
							activeNav === 'contact' ? styles.active : ''
						}`}
						onClick={() => scrollToSection('contact')}
					>
						联系
					</a>
				</nav>
			</div>
		</header>
	)
}
