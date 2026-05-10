const express = require('express');
const jwt = require('jsonwebtoken');
const Database = require('better-sqlite3');
const path = require('path');

const router = express.Router();
const db = new Database(path.join(__dirname, '../database/zhishiku.db'));

const JWT_SECRET = process.env.JWT_SECRET || 'your-secret-key';

// 认证中间件
const authenticate = (req, res, next) => {
    try {
        const token = req.headers.authorization?.replace('Bearer ', '');

        if (!token) {
            return res.status(401).json({ error: '请先登录' });
        }

        const decoded = jwt.verify(token, JWT_SECRET);
        req.user = decoded;
        next();
    } catch (error) {
        res.status(401).json({ error: '登录已过期，请重新登录' });
    }
};

// 获取用户收藏
router.get('/favorites', authenticate, (req, res) => {
    try {
        const favorites = db.prepare(`
            SELECT t.*, uf.created_at as favorited_at
            FROM user_favorites uf
            JOIN templates t ON uf.template_id = t.id
            WHERE uf.user_id = ?
            ORDER BY uf.created_at DESC
        `).all(req.user.userId);

        const formatted = favorites.map(t => ({
            ...t,
            tags: t.tags ? t.tags.split(',') : []
        }));

        res.json({ favorites: formatted });
    } catch (error) {
        console.error('获取收藏错误:', error);
        res.status(500).json({ error: '获取收藏失败' });
    }
});

// 添加收藏
router.post('/favorites/:templateId', authenticate, (req, res) => {
    try {
        const { templateId } = req.params;

        // 检查模板是否存在
        const template = db.prepare('SELECT id FROM templates WHERE id = ?').get(templateId);
        if (!template) {
            return res.status(404).json({ error: '模板不存在' });
        }

        // 检查是否已收藏
        const existing = db.prepare('SELECT id FROM user_favorites WHERE user_id = ? AND template_id = ?')
            .get(req.user.userId, templateId);

        if (existing) {
            return res.status(400).json({ error: '已经收藏过了' });
        }

        // 添加收藏
        db.prepare('INSERT INTO user_favorites (user_id, template_id) VALUES (?, ?)')
            .run(req.user.userId, templateId);

        res.json({ message: '收藏成功' });
    } catch (error) {
        console.error('添加收藏错误:', error);
        res.status(500).json({ error: '添加收藏失败' });
    }
});

// 取消收藏
router.delete('/favorites/:templateId', authenticate, (req, res) => {
    try {
        const { templateId } = req.params;

        db.prepare('DELETE FROM user_favorites WHERE user_id = ? AND template_id = ?')
            .run(req.user.userId, templateId);

        res.json({ message: '取消收藏成功' });
    } catch (error) {
        console.error('取消收藏错误:', error);
        res.status(500).json({ error: '取消收藏失败' });
    }
});

// 获取用户项目
router.get('/projects', authenticate, (req, res) => {
    try {
        const projects = db.prepare(`
            SELECT p.*, t.title as template_title, t.image as template_image
            FROM user_projects p
            LEFT JOIN templates t ON p.template_id = t.id
            WHERE p.user_id = ?
            ORDER BY p.updated_at DESC
        `).all(req.user.userId);

        res.json({ projects });
    } catch (error) {
        console.error('获取项目错误:', error);
        res.status(500).json({ error: '获取项目失败' });
    }
});

// 创建项目
router.post('/projects', authenticate, (req, res) => {
    try {
        const { title, content, templateId } = req.body;

        if (!title) {
            return res.status(400).json({ error: '请填写项目名称' });
        }

        const result = db.prepare(`
            INSERT INTO user_projects (user_id, title, content, template_id)
            VALUES (?, ?, ?, ?)
        `).run(req.user.userId, title, content || '', templateId || null);

        res.status(201).json({
            message: '项目创建成功',
            project: {
                id: result.lastInsertRowid,
                title,
                content,
                template_id: templateId
            }
        });
    } catch (error) {
        console.error('创建项目错误:', error);
        res.status(500).json({ error: '创建项目失败' });
    }
});

// 更新项目
router.put('/projects/:id', authenticate, (req, res) => {
    try {
        const { id } = req.params;
        const { title, content } = req.body;

        // 检查项目是否存在且属于当前用户
        const project = db.prepare('SELECT id FROM user_projects WHERE id = ? AND user_id = ?')
            .get(id, req.user.userId);

        if (!project) {
            return res.status(404).json({ error: '项目不存在或无权限' });
        }

        db.prepare(`
            UPDATE user_projects 
            SET title = ?, content = ?, updated_at = CURRENT_TIMESTAMP
            WHERE id = ?
        `).run(title, content, id);

        res.json({ message: '项目更新成功' });
    } catch (error) {
        console.error('更新项目错误:', error);
        res.status(500).json({ error: '更新项目失败' });
    }
});

// 删除项目
router.delete('/projects/:id', authenticate, (req, res) => {
    try {
        const { id } = req.params;

        const result = db.prepare('DELETE FROM user_projects WHERE id = ? AND user_id = ?')
            .run(id, req.user.userId);

        if (result.changes === 0) {
            return res.status(404).json({ error: '项目不存在或无权限' });
        }

        res.json({ message: '项目删除成功' });
    } catch (error) {
        console.error('删除项目错误:', error);
        res.status(500).json({ error: '删除项目失败' });
    }
});

module.exports = router;
