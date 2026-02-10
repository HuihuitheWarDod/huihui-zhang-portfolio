import React from 'react';
import styles from './Portfolio.less';

interface PortfolioItem {
  id: number;
  title: string;
  category: string;
  description: string;
  image: string;
}

export default function Portfolio() {
  const portfolioItems: PortfolioItem[] = [
    {
      id: 1,
      title: '黑暗主题UI设计',
      category: '界面设计',
      description: '现代暗黑风格的用户界面设计',
      image: '🎨'
    },
    {
      id: 2,
      title: '移动应用设计系统',
      category: '设计系统',
      description: '完整的移动应用设计系统',
      image: '📱'
    },
    {
      id: 3,
      title: '数据可视化仪表板',
      category: '仪表板',
      description: '美观的数据分析仪表板',
      image: '📊'
    },
    {
      id: 4,
      title: '品牌视觉设计',
      category: '品牌设计',
      description: '完整的品牌视觉识别系统',
      image: '🎯'
    },
    {
      id: 5,
      title: '产品原型设计',
      category: '原型设计',
      description: '交互式产品原型演示',
      image: '🚀'
    },
    {
      id: 6,
      title: '网站界面开发',
      category: '前端开发',
      description: '高性能的现代网站界面',
      image: '🌐'
    }
  ];

  return (
    <section id="portfolio" className={styles.portfolio}>
      <div className={styles.container}>
        <div className={styles.header}>
          <h2 className={styles.title}>精选作品</h2>
          <p className={styles.subtitle}>
            我的最佳设计和开发项目集合
          </p>
        </div>

        <div className={styles.grid}>
          {portfolioItems.map((item) => (
            <div key={item.id} className={styles.item}>
              <div className={styles.imageWrapper}>
                <div className={styles.imagePlaceholder}>
                  <span className={styles.emoji}>{item.image}</span>
                </div>
              </div>
              <div className={styles.content}>
                <h3 className={styles.itemTitle}>{item.title}</h3>
                <p className={styles.category}>{item.category}</p>
                <p className={styles.description}>{item.description}</p>
                <a href="#" className={styles.link}>
                  查看详情 →
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
