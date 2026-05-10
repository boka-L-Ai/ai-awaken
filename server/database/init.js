const Database = require('better-sqlite3');
const path = require('path');
const bcrypt = require('bcryptjs');

const dbPath = path.join(__dirname, 'zhishiku.db');
const db = new Database(dbPath);

console.log('🗄️ 初始化数据库...');

// Create users table
db.exec(`
    CREATE TABLE IF NOT EXISTS users (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        username TEXT UNIQUE NOT NULL,
        email TEXT UNIQUE NOT NULL,
        password TEXT NOT NULL,
        avatar TEXT,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
        updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )
`);

console.log('✅ 用户表创建成功');

// Create templates table
db.exec(`
    CREATE TABLE IF NOT EXISTS templates (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        title TEXT NOT NULL,
        description TEXT,
        image TEXT,
        category TEXT,
        tags TEXT,
        is_featured INTEGER DEFAULT 0,
        created_by INTEGER,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY (created_by) REFERENCES users(id)
    )
`);

console.log('✅ 模板表创建成功');

// Create user_favorites table
db.exec(`
    CREATE TABLE IF NOT EXISTS user_favorites (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        user_id INTEGER NOT NULL,
        template_id INTEGER NOT NULL,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY (user_id) REFERENCES users(id),
        FOREIGN KEY (template_id) REFERENCES templates(id),
        UNIQUE(user_id, template_id)
    )
`);

console.log('✅ 收藏表创建成功');

// Create user_projects table
db.exec(`
    CREATE TABLE IF NOT EXISTS user_projects (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        user_id INTEGER NOT NULL,
        title TEXT NOT NULL,
        content TEXT,
        template_id INTEGER,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
        updated_at DATETIME DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY (user_id) REFERENCES users(id),
        FOREIGN KEY (template_id) REFERENCES templates(id)
    )
`);

console.log('✅ 项目表创建成功');

// Insert sample templates
const insertTemplate = db.prepare(`
    INSERT INTO templates (title, description, image, category, tags, is_featured)
    VALUES (?, ?, ?, ?, ?, ?)
`);

const templates = [
    ['横版商务卡片', '专业大气的商务风格卡片模板', 'https://via.placeholder.com/600x400/3B82F6/FFFFFF?text=商务卡片', 'business', '商务办公,专业设计,即用即得', 1],
    ['横版科技风格', '前沿科技感设计模板', 'https://via.placeholder.com/600x400/8B5CF6/FFFFFF?text=科技风格', 'tech', '教育培训,专业设计,即用即得', 1],
    ['横版教育模板', '清新活泼的教育场景模板', 'https://via.placeholder.com/600x400/10B981/FFFFFF?text=教育模板', 'education', '创意设计,专业设计,即用即得', 1],
    ['横版创意设计', '打破常规的创意设计模板', 'https://via.placeholder.com/600x400/F97316/FFFFFF?text=创意设计', 'creative', '科技互联网,专业设计,即用即得', 1],
    ['横版办公模板', '高效简洁的办公场景模板', 'https://via.placeholder.com/600x400/EC4899/FFFFFF?text=办公模板', 'office', '生活娱乐,专业设计,即用即得', 0],
    ['横版生活卡片', '温暖治愈的生活风格模板', 'https://via.placeholder.com/600x400/14B8A6/FFFFFF?text=生活卡片', 'lifestyle', '金融理财,专业设计,即用即得', 0],
    ['横版金融服务', '专业可信的金融场景模板', 'https://via.placeholder.com/600x400/6366F1/FFFFFF?text=金融服务', 'finance', '商务办公,专业设计,即用即得', 0],
    ['横版互联网科技', '充满活力的互联网科技模板', 'https://via.placeholder.com/600x400/3B82F6/FFFFFF?text=互联网科技', 'tech', '教育培训,专业设计,即用即得', 1],
    ['横版教学课件', '生动有趣的教学课件模板', 'https://via.placeholder.com/600x400/8B5CF6/FFFFFF?text=教学课件', 'education', '创意设计,专业设计,即用即得', 0],
    ['横版营销推广', '吸引眼球的营销推广模板', 'https://via.placeholder.com/600x400/F97316/FFFFFF?text=营销推广', 'marketing', '科技互联网,专业设计,即用即得', 1],
    ['横版产品展示', '突出产品卖点的展示模板', 'https://via.placeholder.com/600x400/EC4899/FFFFFF?text=产品展示', 'product', '生活娱乐,专业设计,即用即得', 0],
    ['横版活动宣传', '激发参与热情的活动模板', 'https://via.placeholder.com/600x400/14B8A6/FFFFFF?text=活动宣传', 'event', '金融理财,专业设计,即用即得', 0],
    ['横版数据分析', '直观清晰的数据展示模板', 'https://via.placeholder.com/600x400/6366F1/FFFFFF?text=数据分析', 'business', '商务办公,专业设计,即用即得', 1],
    ['横版团队介绍', '展现团队风采的介绍模板', 'https://via.placeholder.com/600x400/3B82F6/FFFFFF?text=团队介绍', 'team', '教育培训,专业设计,即用即得', 0],
    ['横版项目汇报', '逻辑清晰的项目汇报模板', 'https://via.placeholder.com/600x400/8B5CF6/FFFFFF?text=项目汇报', 'project', '创意设计,专业设计,即用即得', 0],
    ['横版品牌宣传', '塑造品牌形象的宣传模板', 'https://via.placeholder.com/600x400/F97316/FFFFFF?text=品牌宣传', 'brand', '科技互联网,专业设计,即用即得', 0],
    ['横版用户体验', '以用户为中心的设计模板', 'https://via.placeholder.com/600x400/EC4899/FFFFFF?text=用户体验', 'ux', '生活娱乐,专业设计,即用即得', 0],
    ['横版产品功能', '清晰展示产品功能的模板', 'https://via.placeholder.com/600x400/14B8A6/FFFFFF?text=产品功能', 'product', '金融理财,专业设计,即用即得', 0],
    ['横版公司文化', '传递企业文化价值的模板', 'https://via.placeholder.com/600x400/6366F1/FFFFFF?text=公司文化', 'culture', '商务办公,专业设计,即用即得', 0],
    ['横版招聘宣传', '吸引人才的招聘宣传模板', 'https://via.placeholder.com/600x400/3B82F6/FFFFFF?text=招聘宣传', 'recruit', '教育培训,专业设计,即用即得', 0]
];

const insertMany = db.transaction((templates) => {
    for (const template of templates) {
        insertTemplate.run(...template);
    }
});

insertMany(templates);
console.log('✅ 模板数据初始化成功');

// Create a demo user
const hashedPassword = bcrypt.hashSync('demo123', 10);
try {
    db.prepare(`
        INSERT INTO users (username, email, password, avatar)
        VALUES (?, ?, ?, ?)
    `).run('demo', 'demo@example.com', hashedPassword, 'https://via.placeholder.com/100x100/3B82F6/FFFFFF?text=D');
    console.log('✅ 演示用户创建成功 (用户名: demo, 密码: demo123)');
} catch (err) {
    if (err.message.includes('UNIQUE')) {
        console.log('ℹ️  演示用户已存在');
    } else {
        throw err;
    }
}

db.close();
console.log('\n🎉 数据库初始化完成！');
console.log('🚀 运行 npm start 启动服务器');
