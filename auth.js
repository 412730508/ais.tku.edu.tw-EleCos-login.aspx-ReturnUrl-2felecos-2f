// 模擬學生資料
const studentsData = {
    '410123456': {
        id: '410123456',
        name: '王大明',
        department: '資訊工程學系',
        grade: '大三',
        password: 'password'
    },
    '410123457': {
        id: '410123457',
        name: '李小華',
        department: '企業管理學系',
        grade: '大二',
        password: 'password'
    }
};

function handleLogin(event) {
    event.preventDefault();
    
    const studentId = document.getElementById('studentId').value;
    const password = document.getElementById('password').value;
    const rememberMe = document.getElementById('rememberMe').checked;
    
    // 驗證帳號密碼
    const student = studentsData[studentId];
    if (!student || student.password !== password) {
        alert('學號或密碼錯誤！');
        return false;
    }
    
    // 儲存登入狀態
    const loginData = {
        studentId: student.id,
        name: student.name,
        department: student.department,
        grade: student.grade,
        loginTime: new Date().toISOString()
    };
    
    if (rememberMe) {
        localStorage.setItem('loginData', JSON.stringify(loginData));
    } else {
        sessionStorage.setItem('loginData', JSON.stringify(loginData));
    }
    
    alert('登入成功！');
    window.location.href = 'index.html';
    return false;
}

function logout() {
    localStorage.removeItem('loginData');
    sessionStorage.removeItem('loginData');
    alert('已登出！');
    window.location.href = 'login.html';
}

function checkLoginStatus() {
    const loginData = localStorage.getItem('loginData') || sessionStorage.getItem('loginData');
    
    if (loginData) {
        const student = JSON.parse(loginData);
        updateUIForLoggedInUser(student);
        return student;
    }
    
    return null;
}

function updateUIForLoggedInUser(student) {
    // 更新使用者資訊
    const userInfo = document.getElementById('userInfo');
    const userName = document.getElementById('userName');
    const loginLink = document.getElementById('loginLink');
    
    if (userInfo && userName) {
        userName.textContent = student.name;
        userInfo.style.display = 'flex';
    }
    
    if (loginLink) {
        loginLink.textContent = '登出';
        loginLink.href = '#';
        loginLink.onclick = logout;
    }
    
    // 更新個人資訊區塊
    const studentInfo = document.getElementById('studentInfo');
    if (studentInfo) {
        document.getElementById('studentId').textContent = student.studentId;
        document.getElementById('department').textContent = student.department;
        document.getElementById('grade').textContent = student.grade;
        studentInfo.style.display = 'block';
        
        // 顯示快速統計
        const quickStats = document.getElementById('quickStats');
        if (quickStats) {
            quickStats.style.display = 'block';
            updateQuickStats();
        }
    }
}

function updateQuickStats() {
    const selectedCourses = JSON.parse(localStorage.getItem('selectedCourses') || '[]');
    const courseCart = JSON.parse(localStorage.getItem('courseCart') || '[]');
    
    // 計算統計資料
    const totalCourses = selectedCourses.length;
    const totalCredits = selectedCourses.reduce((sum, code) => {
        const course = coursesData?.find(c => c.code === code);
        return sum + (course?.credits || 0);
    }, 0);
    const remainingCredits = 25 - totalCredits;
    
    // 更新顯示
    const totalCoursesEl = document.getElementById('totalCourses');
    const remainingCreditsEl = document.getElementById('remainingCredits');
    const currentCreditsEl = document.getElementById('currentCredits');
    const cartCountEl = document.getElementById('cartCount');
    
    if (totalCoursesEl) totalCoursesEl.textContent = totalCourses;
    if (remainingCreditsEl) remainingCreditsEl.textContent = Math.max(0, remainingCredits);
    if (currentCreditsEl) currentCreditsEl.textContent = totalCredits;
    if (cartCountEl) cartCountEl.textContent = courseCart.length;
}

// 頁面載入時檢查登入狀態
document.addEventListener('DOMContentLoaded', function() {
    const currentUser = checkLoginStatus();
    
    // 如果在登入頁面且已登入，重導向到首頁
    if (window.location.pathname.includes('login.html') && currentUser) {
        window.location.href = 'index.html';
    }
});
