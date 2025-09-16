let filteredCourses = [...coursesData];

function searchCourses() {
    const keyword = document.getElementById('keyword').value.toLowerCase();
    const department = document.getElementById('department').value;
    const courseType = document.getElementById('courseType').value;
    const credits = document.getElementById('credits').value;
    const gradeLimit = document.getElementById('gradeLimit').value;
    const weekday = document.getElementById('weekday').value;
    
    const loading = document.getElementById('loading');
    loading.style.display = 'block';
    
    setTimeout(() => {
        filteredCourses = coursesData.filter(course => {
            // 關鍵字搜尋
            if (keyword && !course.name.toLowerCase().includes(keyword) && 
                !course.instructor.toLowerCase().includes(keyword) && 
                !course.code.toLowerCase().includes(keyword)) {
                return false;
            }
            
            // 系所篩選
            if (department && course.department !== department) {
                return false;
            }
            
            // 課程類型篩選
            if (courseType && course.type !== courseType) {
                return false;
            }
            
            // 學分篩選
            if (credits && course.credits !== parseInt(credits)) {
                return false;
            }
            
            // 年級限制篩選
            if (gradeLimit && course.gradeLimit !== gradeLimit && course.gradeLimit !== '全年級') {
                return false;
            }
            
            // 星期篩選
            if (weekday && !course.time.includes(weekday)) {
                return false;
            }
            
            return true;
        });
        
        loading.style.display = 'none';
        displayCourses(filteredCourses);
    }, 500);
}

function displayCourses(courses) {
    const courseList = document.getElementById('courseList');
    
    if (courses.length === 0) {
        courseList.innerHTML = `
            <div class="alert alert-warning">
                <strong>查無結果</strong><br>
                請調整搜尋條件後重新查詢。
            </div>
        `;
        return;
    }
    
    let html = `
        <h3>搜尋結果 (${courses.length} 門課程)</h3>
        <table class="course-table">
            <thead>
                <tr>
                    <th>課程代碼</th>
                    <th>課程名稱</th>
                    <th>開課系所</th>
                    <th>類型</th>
                    <th>學分</th>
                    <th>授課教師</th>
                    <th>年級限制</th>
                    <th>上課時間</th>
                    <th>人數</th>
                    <th>操作</th>
                </tr>
            </thead>
            <tbody>
    `;
    
    courses.forEach(course => {
        const availableSlots = course.capacity - course.enrolled;
        const statusClass = availableSlots <= 0 ? 'alert-danger' : availableSlots <= 5 ? 'alert-warning' : '';
        
        html += `
            <tr>
                <td><strong>${course.code}</strong></td>
                <td>
                    <a href="#" onclick="showCourseDetail('${course.code}')" style="color: #2d5fa4; text-decoration: none;">
                        ${course.name}
                    </a>
                </td>
                <td>${course.department}</td>
                <td><span class="badge">${course.type}</span></td>
                <td>${course.credits}</td>
                <td>${course.instructor}</td>
                <td>${course.gradeLimit}</td>
                <td>${course.time}</td>
                <td class="${statusClass}">${course.enrolled}/${course.capacity}</td>
                <td>
                    <button class="btn btn-sm" onclick="addToCourseCart('${course.code}')" 
                            ${availableSlots <= 0 ? 'disabled' : ''}>
                        ${availableSlots <= 0 ? '已額滿' : '加入選課'}
                    </button>
                </td>
            </tr>
        `;
    });
    
    html += '</tbody></table>';
    courseList.innerHTML = html;
}

function showCourseDetail(courseCode) {
    const course = coursesData.find(c => c.code === courseCode);
    if (!course) return;
    
    const availableSlots = course.capacity - course.enrolled;
    const prerequisitesText = course.prerequisites.length > 0 ? 
        course.prerequisites.join(', ') : '無';
    
    const detailHtml = `
        <div style="position: fixed; top: 0; left: 0; width: 100%; height: 100%; background: rgba(0,0,0,0.5); z-index: 1000; display: flex; align-items: center; justify-content: center;" onclick="this.remove()">
            <div style="background: white; padding: 2rem; border-radius: 12px; max-width: 600px; width: 90%; max-height: 80%; overflow-y: auto;" onclick="event.stopPropagation()">
                <h3 style="color: #2d5fa4; margin-bottom: 1rem;">${course.code} - ${course.name}</h3>
                <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 1rem; margin-bottom: 1rem;">
                    <div><strong>開課系所：</strong>${course.department}</div>
                    <div><strong>課程類型：</strong>${course.type}</div>
                    <div><strong>學分數：</strong>${course.credits}</div>
                    <div><strong>授課教師：</strong>${course.instructor}</div>
                    <div><strong>年級限制：</strong>${course.gradeLimit}</div>
                    <div><strong>上課時間：</strong>${course.time}</div>
                    <div><strong>上課地點：</strong>${course.location}</div>
                    <div><strong>選課人數：</strong>${course.enrolled}/${course.capacity} (剩餘 ${availableSlots})</div>
                </div>
                <div style="margin-bottom: 1rem;">
                    <strong>先修課程：</strong>${prerequisitesText}
                </div>
                <div style="margin-bottom: 2rem;">
                    <strong>課程簡介：</strong><br>
                    ${course.description}
                </div>
                <div style="text-align: center;">
                    <button class="btn" onclick="addToCourseCart('${course.code}'); this.closest('div[style*=fixed]').remove();" 
                            ${availableSlots <= 0 ? 'disabled' : ''}>
                        ${availableSlots <= 0 ? '課程已額滿' : '加入選課清單'}
                    </button>
                    <button class="btn btn-secondary" onclick="this.closest('div[style*=fixed]').remove()">關閉</button>
                </div>
            </div>
        </div>
    `;
    
    document.body.insertAdjacentHTML('beforeend', detailHtml);
}

function addToCourseCart(courseCode) {
    let courseCart = JSON.parse(localStorage.getItem('courseCart') || '[]');
    
    if (courseCart.includes(courseCode)) {
        alert('此課程已在選課清單中！');
        return;
    }
    
    courseCart.push(courseCode);
    localStorage.setItem('courseCart', JSON.stringify(courseCart));
    
    // 更新購物車計數
    updateCartCount();
    
    alert('課程已加入選課清單！');
}

function resetSearch() {
    document.getElementById('keyword').value = '';
    document.getElementById('department').value = '';
    document.getElementById('courseType').value = '';
    document.getElementById('credits').value = '';
    document.getElementById('gradeLimit').value = '';
    document.getElementById('weekday').value = '';
    
    filteredCourses = [...coursesData];
    displayCourses(filteredCourses);
}

function updateCartCount() {
    const courseCart = JSON.parse(localStorage.getItem('courseCart') || '[]');
    const cartCountElement = document.getElementById('cartCount');
    if (cartCountElement) {
        cartCountElement.textContent = courseCart.length;
    }
}

// 頁面載入時顯示所有課程
document.addEventListener('DOMContentLoaded', function() {
    displayCourses(coursesData);
    updateCartCount();
});
