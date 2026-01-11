document.addEventListener('DOMContentLoaded', () => {
    // 获取所有的标签按钮和内容块
    const tabButtons = document.querySelectorAll('.tab-btn');
    const featurePanes = document.querySelectorAll('.feature-pane');

    // 为每个按钮添加点击事件监听
    tabButtons.forEach(button => {
        button.addEventListener('click', () => {
            // 1. 移除所有按钮的 'active' 类
            tabButtons.forEach(btn => btn.classList.remove('active'));
            
            // 2. 移除所有内容块的 'active' 类
            featurePanes.forEach(pane => pane.classList.remove('active'));

            // 3. 为当前被点击的按钮添加 'active' 类
            button.classList.add('active');

            // 4. 获取被点击按钮指向的目标 ID (例如 "feature1")
            const targetId = button.getAttribute('data-target');
            
            // 5. 找到对应 ID 的内容块，并添加 'active' 类使其显示
            const targetPane = document.getElementById(targetId);
            targetPane.classList.add('active');
        });
    });
});