import React, { useState } from 'react'
import styles from './Contact.less'

interface ContactProps {
	scrollToSection: (section: string) => void
}

export default function Contact({ scrollToSection }: ContactProps) {
	const [formData, setFormData] = useState({
		name: '',
		email: '',
		message: '',
	})

	const handleChange = (
		e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
	) => {
		const { name, value } = e.target
		setFormData((prev) => ({
			...prev,
			[name]: value,
		}))
	}

	const handleSubmit = (e: React.FormEvent) => {
		e.preventDefault()
		alert('感谢您的消息！我会尽快回复您。')
		setFormData({ name: '', email: '', message: '' })
	}

	const socialLinks = [
		{ icon: '📧', label: '邮箱', url: 'mailto:hello@example.com' },
		{ icon: '💼', label: '领英', url: '#' },
		{ icon: '🐙', label: 'GitHub', url: '#' },
		{ icon: '🐦', label: 'Twitter', url: '#' },
		{ icon: '📸', label: '抖音', url: '#' },
	]

	return (
		<section id="contact" className={styles.contact}>
			<div className={styles.container}>
				<div className={styles.header}>
					<h2 className={styles.title}>联系我</h2>
					<p className={styles.subtitle}>
						有项目要合作？或者只是想说声你好？欢迎联系我！
					</p>
				</div>

				<div className={styles.content}>
					<form className={styles.form} onSubmit={handleSubmit}>
						<div className={styles.formGroup}>
							<label className={styles.label}>您的名字</label>
							<input
								type="text"
								name="name"
								value={formData.name}
								onChange={handleChange}
								placeholder="请输入您的名字"
								required
								className={styles.input}
							/>
						</div>

						<div className={styles.formGroup}>
							<label className={styles.label}>电子邮箱</label>
							<input
								type="email"
								name="email"
								value={formData.email}
								onChange={handleChange}
								placeholder="请输入您的邮箱"
								required
								className={styles.input}
							/>
						</div>

						<div className={styles.formGroup}>
							<label className={styles.label}>消息</label>
							<textarea
								name="message"
								value={formData.message}
								onChange={handleChange}
								placeholder="请输入您的消息..."
								required
								rows={6}
								className={styles.textarea}
							></textarea>
						</div>

						<button type="submit" className={styles.submitBtn}>
							发送消息
						</button>
					</form>

					<div className={styles.info}>
						<h3 className={styles.infoTitle}>其他联系方式</h3>
						<p className={styles.infoText}>
							我在各大社交平台都有账号，可以通过以下方式与我联系：
						</p>
						<div className={styles.socialLinks}>
							{socialLinks.map((link, index) => (
								<a
									key={index}
									href={link.url}
									className={styles.socialLink}
									title={link.label}
								>
									<span className={styles.socialIcon}>
										{link.icon}
									</span>
									<span className={styles.socialLabel}>
										{link.label}
									</span>
								</a>
							))}
						</div>

						<div className={styles.stats}>
							<div className={styles.stat}>
								<div className={styles.statNumber}>50+</div>
								<div className={styles.statLabel}>完成项目</div>
							</div>
							<div className={styles.stat}>
								<div className={styles.statNumber}>5+</div>
								<div className={styles.statLabel}>
									年工作经验
								</div>
							</div>
							<div className={styles.stat}>
								<div className={styles.statNumber}>100%</div>
								<div className={styles.statLabel}>
									客户满意度
								</div>
							</div>
						</div>
					</div>
				</div>
			</div>
		</section>
	)
}
