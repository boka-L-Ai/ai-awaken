@echo off
echo ========================================
echo    AI觉醒派 - 快速启动脚本
echo ========================================
echo.

echo [1/4] 检查Node.js...
node -v >nul 2>&1
if %errorlevel% neq 0 (
    echo ❌ 未检测到Node.js！
    echo 请先安装Node.js: https://nodejs.org
    pause
    exit /b 1
)
echo ✅ Node.js已安装
node -v
echo.

echo [2/4] 检查npm...
npm -v >nul 2>&1
if %errorlevel% neq 0 (
    echo ❌ 未检测到npm！
    pause
    exit /b 1
)
echo ✅ npm已安装
npm -v
echo.

if not exist "node_modules" (
    echo [3/4] 安装依赖...
    call npm install
    if %errorlevel% neq 0 (
        echo ❌ 安装依赖失败！
        pause
        exit /b 1
    )
    echo ✅ 依赖安装成功
    echo.
)

if not exist "server/database/zhishiku.db" (
    echo [3/4] 初始化数据库...
    call npm run init-db
    if %errorlevel% neq 0 (
        echo ❌ 数据库初始化失败！
        pause
        exit /b 1
    )
    echo ✅ 数据库初始化成功
    echo.
)

echo [4/4] 启动服务器...
echo.
echo ========================================
echo    🚀 服务器启动成功！
echo.
echo    访问地址: http://localhost:3000
echo.
echo    演示账户: demo@example.com
echo    密码: demo123
echo.
echo    按 Ctrl+C 停止服务器
echo ========================================
echo.

call npm start

pause
