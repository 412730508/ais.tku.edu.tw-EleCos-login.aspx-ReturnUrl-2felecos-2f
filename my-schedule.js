let selectedCourses = [];
let currentView = 'schedule';

function loadSelectedCourses() {
    const selectedCodes = JSON.parse(localStorage.getItem('selectedCourses') || '[]');
    selectedCourses = selectedCodes.map(code => 
        coursesData.find(course => course.code === code)
    ).filter(course => course);
    
    updateStatistics();
    if (selectedCourses.length === 0) {
        showEmptySchedule();
    } else {
        showScheduleView();
    }
}

function updateStatistics() {
    const totalCourses = selectedCourses.length;
    const totalCredits = selectedCourses.reduce((sum, course) => sum + course.credits, 0);
    const requiredCourses = selectedCourses.filter(course => course.type === '必修').length;
    const electiveCourses = selectedCourses.filter(course => course.type === '選修' || course.type === '通識').length;
    
    document.getElementById('totalCourses').textContent = totalCourses;
    document.getElementById('totalCredits').textContent = totalCredits;
    document.getElementById('requiredCourses').textContent = requiredCourses;
    document.getElementById('electiveCourses').textContent = electiveCourses;
}

function showEmptySchedule() {
    document.getElementById('scheduleView').style.display = 'none';
    document.getElementById('listView').style.display = 'none';
    document.getElementById('emptySchedule').style.display = 'block';
}

function showScheduleView() {
    if (selectedCourses.length === 0) {
        showEmptySchedule();
        return;
    }
    
    currentView = 'schedule';
    document.getElementById('scheduleView').style.display = 'block';
    document.getElementById('listView').style.display = 'none';
    document.getElementById('emptySchedule').style.display = 'none';
    
    document.getElementById('scheduleBtn').className = 'btn';
    document.getElementById('listBtn').className = 'btn btn-secondary';
    
    generateScheduleTable();
}

function showListView() {
    if (selectedCourses.length === 0) {
        showEmptySchedule();
        return;
    }
    
    currentView = 'list';
    document.getElementById('scheduleView').style.display = 'none';
    document.getElementById('listView').style.display = 'block';
    document.getElementById('emptySchedule').style.display = 'none';
    
    document.getElementById('scheduleBtn').className = 'btn btn-secondary';
    document.getElementById('listBtn').className = 'btn';
    
    generateCourseList();
}

function generateScheduleTable() {
    const tbody = document.getElementById('scheduleTableBody');
    const timeSlots = [
        '1', '2', '3', '4', '5', '6', '7', '8', '9', '10'
    ];
    const days = ['一', '二', '三', '四', '五'];
    
    // 初始化課表格子
    const schedule = {};
    days.forEach(day => {
        schedule[day] = {};
        timeSlots.forEach(slot => {
            schedule[day][slot] = null;
        });
    });
    
    // 填入課程
    selectedCourses.forEach(course => {
        const timeMatch = course.time.match(/([一二三四五六日])\s*(\d+)-(\d+)/);
        if (timeMatch) {
            const day = timeMatch[1];
            const startSlot = parseInt(timeMatch[2]);
            const endSlot = parseInt(timeMatch[3]);
            
            for (let slot = startSlot; slot <= endSlot; slot++) {
                if (schedule[day] && schedule[day][slot.toString()]) {
                    // 檢查衝突
                    schedule[day][slot.toString()] = {
                        ...course,
                        conflict: true
                    };
                } else if (schedule[day]) {
                    schedule[day][slot.toString()] = course;
                }
            }
        }
    });
    
    let html = '';
    timeSlots.forEach(slot => {
        html += `<tr>`;
        html += `<td class="time-slot">第${slot}節</td>`;
        
        days.forEach(day => {
            const course = schedule[day][slot];
            if (course) {
                const conflictClass = course.conflict ? ' conflict' : '';
                html += `
                    <td>
                        <div class="course-block${conflictClass}" onclick="showCourseInfo('${course.code}')">
                            <div style="font-weight: bold; font-size: 0.8rem;">${course.code}</div>
                            <div style="font-size: 0.7rem;">${course.name}</div>
                            <div style="font-size: 0.6rem;">${course.location}</div>
                        </div>
                    </td>
                `;
            } else {
                html += '<td></td>';
            }
        });
        
        html += `</tr>`;
    });
    
    tbody.innerHTML = html;
}

function generateCourseList() {
    const courseList = document.getElementById('courseList');
    
    let html = `
        <table class="course-table">
            <thead>
                <tr>
                    <th>課程代碼</th>
                    <th>課程名稱</th>
                    <th>類型</th>
                    <th>學分</th>
                    <th>授課教師</th>
                    <th>上課時間</th>
                    <th>上課地點</th>
                    <th>操作</th>
                </tr>
            </thead>
            <tbody>
    `;
    
    selectedCourses.forEach(course => {
        html += `
            <tr>
                <td><strong>${course.code}</strong></td>
                <td>${course.name}</td>
                <td><span class="badge">${course.type}</span></td>
                <td>${course.credits}</td>
                <td>${course.instructor}</td>
                <td>${course.time}</td>
                <td>${course.location}</td>
                <td>
                    <button class="btn btn-danger btn-sm" onclick="dropCourse('${course.code}')">
                        退選
                    </button>
                </td>
            </tr>
        `;
    });
    
    html += '</tbody></table>';
    courseList.innerHTML = html;
}

function showCourseInfo(courseCode) {
    const course = coursesData.find(c => c.code === courseCode);
    if (!course) return;
    
    const detailHtml = `
        <div style="position: fixed; top: 0; left: 0; width: 100%; height: 100%; background: rgba(0,0,0,0.5); z-index: 1000; display: flex; align-items: center; justify-content: center;" onclick="this.remove()">
            <div style="background: white; padding: 2rem; border-radius: 12px; max-width: 500px; width: 90%;" onclick="event.stopPropagation()">
                <h3 style="color: #2d5fa4; margin-bottom: 1rem;">${course.code} - ${course.name}</h3>
                <div style="margin-bottom: 1rem;">
                    <strong>授課教師：</strong>${course.instructor}<br>
                    <strong>上課時間：</strong>${course.time}<br>
                    <strong>上課地點：</strong>${course.location}<br>
                    <strong>學分：</strong>${course.credits}<br>
                    <strong>課程類型：</strong>${course.type}
                </div>
                <div style="margin-bottom: 1rem;">
                    <strong>課程簡介：</strong><br>
                    ${course.description}
                </div>
                <div style="text-align: center;">
                    <button class="btn btn-danger" onclick="dropCourse('${course.code}'); this.closest('div[style*=fixed]').remove();">
                        退選此課程
                    </button>
                    <button class="btn btn-secondary" onclick="this.closest('div[style*=fixed]').remove()">關閉</button>
                </div>
            </div>
        </div>
    `;
    
    document.body.insertAdjacentHTML('beforeend', detailHtml);
}

function dropCourse(courseCode) {
    if (!confirm('確定要退選這門課程嗎？')) {
        return;
    }
    
    let selectedCodes = JSON.parse(localStorage.getItem('selectedCourses') || '[]');
    selectedCodes = selectedCodes.filter(code => code !== courseCode);
    localStorage.setItem('selectedCourses', JSON.stringify(selectedCodes));
    
    alert('退選成功！');
    loadSelectedCourses();
}

// 頁面載入時執行
document.addEventListener('DOMContentLoaded', loadSelectedCourses);
