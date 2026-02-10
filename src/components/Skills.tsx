import React from 'react';
import styles from './Skills.less';

interface Skill {
  name: string;
  level: number;
  icon: string;
}

interface SkillCategory {
  title: string;
  icon: string;
  description: string;
  skills: Skill[];
}

export default function Skills() {
  const skillCategories: SkillCategory[] = [
    {
      title: '界面设计',
      icon: '✏️',
      description: '设计精美的用户界面和体验',
      skills: [
        { name: 'UI/UX 设计', level: 95 },
        { name: '界面原型', level: 90 },
        { name: '视觉设计', level: 92 },
      ]
    },
    {
      title: '3D建模',
      icon: '🎯',
      description: '创建逼真的3D模型和场景',
      skills: [
        { name: '模型建模', level: 88 },
        { name: '材质纹理', level: 85 },
        { name: '动画制作', level: 82 },
      ]
    },
    {
      title: '运动图形',
      icon: '🎬',
      description: '设计动感的视觉动画效果',
      skills: [
        { name: '动画设计', level: 90 },
        { name: '视频编辑', level: 87 },
        { name: '特效合成', level: 85 },
      ]
    }
  ];

  const otherSkills = [
    { label: '平面设计', value: 88 },
    { label: '品牌设计', value: 85 },
    { label: '原型设计', value: 92 },
    { label: '产品管理', value: 78 },
    { label: '团队协作', value: 90 },
    { label: '项目管理', value: 82 }
  ];

  return (
    <section id="about" className={styles.skills}>
      <div className={styles.container}>
        <div className={styles.header}>
          <h2 className={styles.title}>技能与专长</h2>
          <p className={styles.subtitle}>
            我在设计和开发领域拥有丰富的经验和专业知识
          </p>
        </div>

        <div className={styles.categories}>
          {skillCategories.map((category, index) => (
            <div key={index} className={styles.category}>
              <div className={styles.categoryHeader}>
                <div className={styles.iconWrapper}>
                  <span className={styles.icon}>{category.icon}</span>
                </div>
                <div>
                  <h3 className={styles.categoryTitle}>{category.title}</h3>
                  <p className={styles.categoryDesc}>{category.description}</p>
                </div>
              </div>
              <div className={styles.skillList}>
                {category.skills.map((skill, idx) => (
                  <div key={idx} className={styles.skillItem}>
                    <div className={styles.skillHeader}>
                      <span className={styles.skillName}>{skill.name}</span>
                      <span className={styles.skillPercent}>{skill.level}%</span>
                    </div>
                    <div className={styles.progressBar}>
                      <div 
                        className={styles.progress}
                        style={{ width: `${skill.level}%` }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className={styles.otherSkills}>
          <h3 className={styles.otherTitle}>其他技能</h3>
          <div className={styles.skillTags}>
            {otherSkills.map((skill, index) => (
              <div key={index} className={styles.tag}>
                <span className={styles.tagLabel}>{skill.label}</span>
                <div className={styles.tagBar}>
                  <div 
                    className={styles.tagProgress}
                    style={{ width: `${skill.value}%` }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
