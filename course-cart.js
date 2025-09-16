let courseCart = [];
let conflicts = [];
let prerequisiteIssues = [];

function loadCourseCart() {
    courseCart = JSON.parse(localStorage.getItem('courseCart') || '[]');
    displayCourseCart();
    checkConflictsAndPrerequisites();
}

function displayCourseCart() {
    const cartList = document.getElementById('courseCartList');
    const cartSummary = document.getElementById('cartSummary');
    const cartActions = document.getElementById('cartActions');
    
    if (courseCart.length === 0) {
        cartList.innerHTML = `
            <div class="alert alert-warning">
                <h3>選課清單是空的</h3>
                <p>請先到<a href="course-search.html" style="color: #2d5fa4;">課程查詢</a>頁面選擇您要修的課程。</p>
            </div>
        `;
        cartSummary.style.display = 'none';
        cartActions.style.display = 'none';
        return;
    }
    
    const cartCourses = courseCart.map(code => 
        coursesData.find(course => course.code === code)
    ).filter(course => course);
    
    let html = `
        <table class="course-table">
            <thead>
                <tr>
                    <th>課程代碼</th>
                    <th>課程名稱</th>
                    <th>學分</th>
                    <th>授課教師</th>
                    <th>上課時間</th>
                    <th>上課地點</th>
                    <th>狀態</th>
                    <th>操作</th>
                </tr>
            </thead>
            <tbody>
    `;
    
    cartCourses.forEach(course => {
        const hasConflict = conflicts.some(conflict => 
            conflict.includes(course.code)
        );
        const hasPrerequisiteIssue = prerequisiteIssues.some(issue => 
            issue.course === course.code
        );
        
        let statusBadge = '';
        if (hasConflict) {
            statusBadge = '<span style="color: #dc3545;">⚠️ 時間衝突</span>';
        } else if (hasPrerequisiteIssue) {
            statusBadge = '<span style="color: #ffc107;">⚠️ 條件不符</span>';
        } else {
            statusBadge = '<span style="color: #28a745;">✓ 可選</span>';
        }
        
        html += `
            <tr ${hasConflict ? 'style="background-color: #ffebee;"' : ''}>
                <td><strong>${course.code}</strong></td>
                <td>${course.name}</td>
                <td>${course.credits}</td>
                <td>${course.instructor}</td>
                <td>${course.time}</td>
                <td>${course.location}</td>
                <td>${statusBadge}</td>
                <td>
                    <button class="btn btn-danger btn-sm" onclick="removeFromCart('${course.code}')">
                        移除
                    </button>
                </td>
            </tr>
        `;
    });
    
    html += '</tbody></table>';
    cartList.innerHTML = html;
    
    // 更新統計
    updateCartSummary(cartCourses);
    cartSummary.style.display = 'block';
    cartActions.style.display = 'block';
}

function updateCartSummary(cartCourses) {
    const courseCount = cartCourses.length;
    const totalCredits = cartCourses.reduce((sum, course) => sum + course.credits, 0);
    
    document.getElementById('courseCount').textContent = courseCount;
    document.getElementById('totalCredits').textContent = totalCredits;
    document.getElementById('conflictWarning').textContent = conflicts.length > 0 ? `${conflicts.length} 組衝突` : '無';
    document.getElementById('prerequisiteWarning').textContent = prerequisiteIssues.length > 0 ? `${prerequisiteIssues.length} 個問題` : '通過';
    
    // 更新提交按鈕狀態
    const submitBtn = document.getElementById('submitBtn');
    if (conflicts.length > 0) {
        submitBtn.disabled = true;
        submitBtn.textContent = '有時間衝突，無法提交';
        submitBtn.className = 'btn btn-danger';
    } else {
        submitBtn.disabled = false;
        submitBtn.textContent = '提交選課申請';
        submitBtn.className = 'btn btn-success';
    }
}

function checkConflictsAndPrerequisites() {
    conflicts = [];
    prerequisiteIssues = [];
    
    const cartCourses = courseCart.map(code => 
        coursesData.find(course => course.code === code)
    ).filter(course => course);
    
    // 檢查時間衝突
    for (let i = 0; i < cartCourses.length; i++) {
        for (let j = i + 1; j < cartCourses.length; j++) {
            if (checkTimeConflict(cartCourses[i].time, cartCourses[j].time)) {
                conflicts.push([cartCourses[i].code, cartCourses[j].code]);
            }
        }
    }
    
    // 檢查先修課程（模擬學生已完成的課程）
    const completedCourses = ['CS101', 'MG101', 'ENG101', 'GE101']; // 模擬資料
    
    cartCourses.forEach(course => {
        if (!checkPrerequisites(course.code, completedCourses)) {
            prerequisiteIssues.push({
                course: course.code,
                missing: course.prerequisites.filter(prereq => !completedCourses.includes(prereq))
            });
        }
    });
    
    displayConflictDetails();
    displayPrerequisiteDetails();
}

function displayConflictDetails() {
    const conflictDetails = document.getElementById('conflictDetails');
    const conflictList = document.getElementById('conflictList');
    
    if (conflicts.length === 0) {
        conflictDetails.style.display = 'none';
        return;
    }
    
    let html = '';
    conflicts.forEach(conflict => {
        const course1 = coursesData.find(c => c.code === conflict[0]);
        const course2 = coursesData.find(c => c.code === conflict[1]);
        html += `
            <li>
                <strong>${course1.code} ${course1.name}</strong> (${course1.time}) 與 
                <strong>${course2.code} ${course2.name}</strong> (${course2.time}) 時間重疊
            </li>
        `;
    });
    
    conflictList.innerHTML = html;
    conflictDetails.style.display = 'block';
}

function displayPrerequisiteDetails() {
    const prerequisiteDetails = document.getElementById('prerequisiteDetails');
    const prerequisiteList = document.getElementById('prerequisiteList');
    
    if (prerequisiteIssues.length === 0) {
        prerequisiteDetails.style.display = 'none';
        return;
    }
    
    let html = '';
    prerequisiteIssues.forEach(issue => {
        const course = coursesData.find(c => c.code === issue.course);
        html += `
            <li>
                <strong>${course.code} ${course.name}</strong> 需要先修課程：${issue.missing.join(', ')}
            </li>
        `;
    });
    
    prerequisiteList.innerHTML = html;
    prerequisiteDetails.style.display = 'block';
}

function removeFromCart(courseCode) {
    courseCart = courseCart.filter(code => code !== courseCode);
    localStorage.setItem('courseCart', JSON.stringify(courseCart));
    loadCourseCart();
}

function clearCart() {
    if (confirm('確定要清空所有選課清單嗎？')) {
        courseCart = [];
        localStorage.setItem('courseCart', JSON.stringify(courseCart));
        loadCourseCart();
    }
}

function submitCourseSelection() {
    if (conflicts.length > 0) {
        alert('請先解決時間衝突問題！');
        return;
    }
    
    if (prerequisiteIssues.length > 0) {
        if (!confirm('有先修課程警告，仍要繼續提交嗎？')) {
            return;
        }
    }
    
    // 模擬提交過程
    const submitBtn = document.getElementById('submitBtn');
    const originalText = submitBtn.textContent;
    submitBtn.textContent = '提交中...';
    submitBtn.disabled = true;
    
    setTimeout(() => {
        // 將課程移到已選課程
        let selectedCourses = JSON.parse(localStorage.getItem('selectedCourses') || '[]');
        selectedCourses = [...new Set([...selectedCourses, ...courseCart])];
        localStorage.setItem('selectedCourses', JSON.stringify(selectedCourses));
        
        // 清空選課清單
        localStorage.setItem('courseCart', JSON.stringify([]));
        
        alert('選課申請已提交成功！');
        window.location.href = 'my-schedule.html';
    }, 2000);
}

// 頁面載入時執行
document.addEventListener('DOMContentLoaded', loadCourseCart);
