// 工具函数

// 首字母大写
export function capitalizeFirstLetter(string) {
    return string.charAt(0).toUpperCase() + string.slice(1);
}

// 显示状态消息
export function showStatus(message, type) {
    const statusElement = document.getElementById('statusMessage');
    statusElement.textContent = message;
    statusElement.className = 'status';
    statusElement.classList.add(type);
    
    // 5秒后隐藏消息
    setTimeout(() => {
        statusElement.style.display = 'none';
    }, 5000);
}