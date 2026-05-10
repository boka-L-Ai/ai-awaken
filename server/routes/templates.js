const express = require('express');
const Database = require('better-sqlite3');
const path = require('path');

const router = express.Router();
const db = new Database(path.join(__dirname, '../database/zhishiku.db'));

// 获取所有模板
router.get('/', (req, res) => {
    try {
        const { category, search, featured } = req.query;

        let query = 'SELECT * FROM templates WHERE 1=1';
        const params = [];

        if (category && category !== 'all') {
            query += ' AND category = ?';
            params.push(category);
        }

        if (featured === 'true') {
            query += ' AND is_featured = 1';
        }

        if (search) {
            query += ' AND (title LIKE ? OR description LIKE ? OR tags LIKE ?)';
            const searchTerm = `%${search}%`;
            params.push(searchTerm, searchTerm, searchTerm);
        }

        query += ' ORDER BY is_featured DESC, created_at DESC';

        const templates = db.prepare(query).all(...params);

        // 解析tags字段
        const formattedTemplates = templates.map(t => ({
            ...t,
            tags: t.tags ? t.tags.split(',') : []
        }));

        res.json({ templates: formattedTemplates });
    } catch (error) {
        console.error('获取模板错误:', error);
        res.status(500).json({ error: '获取模板失败' });
    }
});

// 获取单个模板
router.get('/:id', (req, res) => {
    try {
        const { id } = req.params;
        const template = db.prepare('SELECT * FROM templates WHERE id = ?').get(id);

        if (!template) {
            return res.status(404).json({ error: '模板不存在' });
        }

        template.tags = template.tags ? template.tags.split(',') : [];

        // 获取相关模板
        const relatedTemplates = db.prepare(
            'SELECT * FROM templates WHERE category = ? AND id != ? ORDER BY RANDOM() LIMIT 4'
        ).all(template.category, id);

        const formattedRelated = relatedTemplates.map(t => ({
            ...t,
            tags: t.tags ? t.tags.split(',') : []
        }));

        res.json({ template, relatedTemplates: formattedRelated });
    } catch (error) {
        console.error('获取模板详情错误:', error);
        res.status(500).json({ error: '获取模板详情失败' });
    }
});

// 获取分类统计
router.get('/stats/categories', (req, res) => {
    try {
        const stats = db.prepare(`
            SELECT category, COUNT(*) as count 
            FROM templates 
            GROUP BY category
        `).all();

        const categoryMap = {
            business: { name: '商务办公', icon: '💼' },
            tech: { name: '科技互联网', icon: '🚀' },
            education: { name: '教育培训', icon: '📚' },
            creative: { name: '创意设计', icon: '🎨' },
            finance: { name: '金融理财', icon: '💰' },
            lifestyle: { name: '生活娱乐', icon: '🌈' }
        };

        const formattedStats = stats.map(s => ({
            id: s.category,
            name: categoryMap[s.category]?.name || s.category,
            icon: categoryMap[s.category]?.icon || '📁',
            count: s.count
        }));

        res.json({ categories: formattedStats });
    } catch (error) {
        console.error('获取分类统计错误:', error);
        res.status(500).json({ error: '获取分类统计失败' });
    }
});

module.exports = router;
