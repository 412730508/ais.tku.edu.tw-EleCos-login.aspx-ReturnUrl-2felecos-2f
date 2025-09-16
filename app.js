// 全域應用程式設定和公用函數

// 初始化應用程式
document.addEventListener('DOMContentLoaded', function() {
    // 檢查登入狀態
    checkLoginStatus();
    
    // 更新購物車計數
    updateCartCount();
    
    // 設定導航選單高亮
    updateNavigation();
    
    // 初始化工具提示
    initTooltips();
});

function updateCartCount() {
    const courseCart = JSON.parse(localStorage.getItem('courseCart') || '[]');
    const cartCountElements = document.querySelectorAll('#cartCount, .cart-count');
    
    cartCountElements.forEach(element => {
        if (element) {
            element.textContent = courseCart.length;
            element.style.display = courseCart.length > 0 ? 'inline' : 'none';
        }
    });
}

function updateNavigation() {
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    const navLinks = document.querySelectorAll('nav a');
    
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === currentPage) {
            link.classList.add('active');
        }
    });
}

function initTooltips() {
    // 為有 data-tooltip 屬性的元素初始化工具提示
    const tooltipElements = document.querySelectorAll('[data-tooltip]');
    
    tooltipElements.forEach(element => {
        element.addEventListener('mouseenter', showTooltip);
        element.addEventListener('mouseleave', hideTooltip);
    });
}

function showTooltip(event) {
    const element = event.target;
    const tooltipText = element.getAttribute('data-tooltip');
    
    if (!tooltipText) return;
    
    const tooltip = document.createElement('div');
    tooltip.className = 'tooltip-popup';
    tooltip.textContent = tooltipText;
    tooltip.style.cssText = `
        position: absolute;
        background: #333;
        color: white;
        padding: 0.5rem;
        border-radius: 4px;
        font-size: 0.8rem;
        white-space: nowrap;
        z-index: 1000;
        pointer-events: none;
    `;
    
    document.body.appendChild(tooltip);
    
    const rect = element.getBoundingClientRect();
    tooltip.style.left = rect.left + (rect.width / 2) - (tooltip.offsetWidth / 2) + 'px';
    tooltip.style.top = rect.top - tooltip.offsetHeight - 5 + 'px';
    
    element._tooltip = tooltip;
}

function hideTooltip(event) {
    const element = event.target;
    if (element._tooltip) {
        element._tooltip.remove();
        delete element._tooltip;
    }
}

// 通用的顯示訊息函數
function showMessage(message, type = 'info', duration = 3000) {
    const messageDiv = document.createElement('div');
    messageDiv.className = `alert alert-${type}`;
    messageDiv.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        z-index: 9999;
        max-width: 400px;
        opacity: 0;
        transition: opacity 0.3s;
    `;
    messageDiv.textContent = message;
    
    document.body.appendChild(messageDiv);
    
    // 淡入效果
    setTimeout(() => {
        messageDiv.style.opacity = '1';
    }, 10);
    
    // 自動移除
    setTimeout(() => {
        messageDiv.style.opacity = '0';
        setTimeout(() => {
            messageDiv.remove();
        }, 300);
    }, duration);
}

// 通用的確認對話框
function showConfirm(message, callback) {
    const confirmDiv = document.createElement('div');
    confirmDiv.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0,0,0,0.5);
        z-index: 10000;
        display: flex;
        align-items: center;
        justify-content: center;
    `;
    
    confirmDiv.innerHTML = `
        <div style="background: white; padding: 2rem; border-radius: 8px; max-width: 400px; text-align: center;">
            <h3 style="margin-bottom: 1rem; color: #2d5fa4;">確認</h3>
            <p style="margin-bottom: 2rem;">${message}</p>
            <div>
                <button class="btn btn-danger" onclick="this.closest('div[style*=fixed]').remove(); (${callback})(true);">確定</button>
                <button class="btn btn-secondary" onclick="this.closest('div[style*=fixed]').remove(); (${callback})(false);" style="margin-left: 1rem;">取消</button>
            </div>
        </div>
    `;
    
    document.body.appendChild(confirmDiv);
}

// 格式化時間顯示
function formatTime(timeString) {
    const timeMap = {
        '一': '星期一',
        '二': '星期二', 
        '三': '星期三',
        '四': '星期四',
        '五': '星期五',
        '六': '星期六',
        '日': '星期日'
    };
    
    return timeString.replace(/[一二三四五六日]/g, match => timeMap[match]);
}

// 計算學分統計
function calculateCreditStats(courses) {
    const totalCredits = courses.reduce((sum, course) => sum + course.credits, 0);
    const requiredCredits = courses.filter(c => c.type === '必修').reduce((sum, course) => sum + course.credits, 0);
    const electiveCredits = courses.filter(c => c.type === '選修' || c.type === '通識').reduce((sum, course) => sum + course.credits, 0);
    
    return {
        total: totalCredits,
        required: requiredCredits,
        elective: electiveCredits
    };
}

// 本地儲存輔助函數
const Storage = {
    set(key, value) {
        try {
            localStorage.setItem(key, JSON.stringify(value));
            return true;
        } catch (error) {
            console.error('儲存失敗:', error);
            return false;
        }
    },
    
    get(key, defaultValue = null) {
        try {
            const item = localStorage.getItem(key);
            return item ? JSON.parse(item) : defaultValue;
        } catch (error) {
            console.error('讀取失敗:', error);
            return defaultValue;
        }
    },
    
    remove(key) {
        try {
            localStorage.removeItem(key);
            return true;
        } catch (error) {
            console.error('刪除失敗:', error);
            return false;
        }
    }
};

// 防抖函數，用於搜尋輸入
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// 課程相關輔助函數
const CourseUtils = {
    // 檢查課程是否已選
    isSelected(courseCode) {
        const selectedCourses = Storage.get('selectedCourses', []);
        return selectedCourses.includes(courseCode);
    },
    
    // 檢查課程是否在購物車
    isInCart(courseCode) {
        const courseCart = Storage.get('courseCart', []);
        return courseCart.includes(courseCode);
    },
    
    // 獲取課程完整資訊
    getCourseInfo(courseCode) {
        return coursesData?.find(course => course.code === courseCode) || null;
    },
    
    // 檢查時間衝突
    hasTimeConflict(time1, time2) {
        return checkTimeConflict(time1, time2);
    }
};

// 錯誤處理
window.addEventListener('error', function(event) {
    console.error('頁面錯誤:', event.error);
    // 可以在這裡添加錯誤回報功能
});

// 確保所有外部連結在新視窗開啟
document.addEventListener('click', function(event) {
    if (event.target.tagName === 'A' && event.target.href && event.target.href.startsWith('http') && !event.target.href.includes(window.location.hostname)) {
        event.target.target = '_blank';
        event.target.rel = 'noopener noreferrer';
    }
});
