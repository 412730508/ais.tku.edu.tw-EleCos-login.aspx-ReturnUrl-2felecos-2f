const announcementsData = [
    {
        id: 1,
        title: "113學年度第1學期選課系統將於6/20 09:00開放",
        content: "各位同學注意，113學年度第1學期選課系統將於6月20日上午9時正式開放。請同學們提前準備好選課清單，並注意以下事項：\n\n1. 選課開放時間：6/20 09:00 - 6/27 17:00\n2. 加退選時間：9/2 09:00 - 9/9 17:00\n3. 請確認先修課程及年級限制\n4. 注意課程容量限制\n\n如有疑問請洽詢各系辦公室。",
        date: "2024/06/15",
        category: "important",
        important: true
    },
    {
        id: 2,
        title: "選課前請確認先修/年級限制，避免選課失敗",
        content: "提醒各位同學，在進行選課前請務必確認以下事項：\n\n1. 檢查課程的先修課程要求\n2. 確認年級限制是否符合\n3. 注意課程時間是否衝突\n4. 確認學分上限規定\n\n系統會自動檢查部分條件，但仍請同學自行確認，以免選課失敗。",
        date: "2024/06/14",
        category: "important",
        important: true
    },
    {
        id: 3,
        title: "系統維護通知：6/19 22:00~24:00",
        content: "為提供更好的服務品質，選課系統將於6月19日晚間10點至12點進行系統維護，維護期間系統將暫停服務。\n\n維護內容包括：\n1. 伺服器效能優化\n2. 資料庫更新\n3. 安全性強化\n\n請同學們安排時間，避免在維護期間使用系統。如有緊急需求，請聯絡課務組。",
        date: "2024/06/13",
        category: "system",
        important: false
    },
    {
        id: 4,
        title: "新增英語授課課程標示功能",
        content: "為方便同學識別英語授課課程，系統已新增課程語言標示功能。\n\n新功能說明：\n1. 英語授課課程將顯示「英語授課」標籤\n2. 可在課程查詢中篩選授課語言\n3. 課程詳細頁面會顯示授課語言資訊\n\n此功能已上線，歡迎同學們使用。",
        date: "2024/06/12",
        category: "system",
        important: false
    },
    {
        id: 5,
        title: "CS330前端網頁開發課程教室異動",
        content: "CS330前端網頁開發課程因教室設備維護，教室異動如下：\n\n原教室：B106\n新教室：B108\n異動時間：6/25起\n\n請修習此課程的同學注意教室變更，避免跑錯教室。如有疑問請聯絡資工系辦。",
        date: "2024/06/11",
        category: "course",
        important: false
    },
    {
        id: 6,
        title: "暑期課程選課開放時間公告",
        content: "113年暑期課程選課即將開放，相關時程如下：\n\n選課時間：7/1 09:00 - 7/5 17:00\n上課時間：7/15 - 8/30\n\n暑期課程採密集授課方式，請同學評估自身學習狀況後再行選課。詳細課程資訊請至課務系統查詢。",
        date: "2024/06/10",
        category: "important",
        important: true
    },
    {
        id: 7,
        title: "學分抵免申請開始受理",
        content: "113學年度學分抵免申請即日起開始受理，申請期限至8/31止。\n\n申請資格：\n1. 轉學生\n2. 重考生\n3. 修習校外課程學生\n\n請備妥相關文件至教務處辦理，逾期不受理。",
        date: "2024/06/09",
        category: "important",
        important: false
    },
    {
        id: 8,
        title: "選課系統手機版APP即將上線",
        content: "為提供更便利的選課服務，選課系統手機版APP預計於7月底正式上線。\n\nAPP功能包括：\n1. 課程查詢與選課\n2. 課表檢視\n3. 即時通知推播\n4. 離線課表檢視\n\n敬請期待！",
        date: "2024/06/08",
        category: "system",
        important: false
    }
];

let currentFilter = 'all';

function displayAnnouncements(announcements) {
    const announcementsList = document.getElementById('announcementsList');
    
    if (announcements.length === 0) {
        announcementsList.innerHTML = `
            <div class="alert alert-warning">
                <h3>查無公告</h3>
                <p>目前沒有符合條件的公告。</p>
            </div>
        `;
        return;
    }
    
    let html = '';
    announcements.forEach(announcement => {
        const importantBadge = announcement.important ? 
            '<span style="background: #dc3545; color: white; padding: 0.2rem 0.5rem; border-radius: 4px; font-size: 0.8rem; margin-left: 0.5rem;">重要</span>' : '';
        
        html += `
            <div class="announcement-item" onclick="showAnnouncementDetail(${announcement.id})">
                <div class="announcement-header">
                    <h3>${announcement.title}${importantBadge}</h3>
                    <span class="date">${announcement.date}</span>
                </div>
                <div class="announcement-preview">
                    ${announcement.content.substring(0, 100)}...
                </div>
            </div>
        `;
    });
    
    announcementsList.innerHTML = html;
}

function filterAnnouncements(category) {
    currentFilter = category;
    
    // 更新按鈕樣式
    document.querySelectorAll('.announcement-categories button').forEach(btn => {
        btn.className = 'btn btn-secondary';
    });
    document.getElementById(category + 'Btn').className = 'btn';
    
    let filteredAnnouncements;
    if (category === 'all') {
        filteredAnnouncements = announcementsData;
    } else if (category === 'important') {
        filteredAnnouncements = announcementsData.filter(a => a.important);
    } else {
        filteredAnnouncements = announcementsData.filter(a => a.category === category);
    }
    
    displayAnnouncements(filteredAnnouncements);
}

function showAnnouncementDetail(id) {
    const announcement = announcementsData.find(a => a.id === id);
    if (!announcement) return;
    
    const importantBadge = announcement.important ? 
        '<span style="background: #dc3545; color: white; padding: 0.3rem 0.8rem; border-radius: 4px; font-size: 0.9rem; margin-left: 1rem;">重要公告</span>' : '';
    
    const detailHtml = `
        <div style="position: fixed; top: 0; left: 0; width: 100%; height: 100%; background: rgba(0,0,0,0.5); z-index: 1000; display: flex; align-items: center; justify-content: center;" onclick="this.remove()">
            <div style="background: white; padding: 2rem; border-radius: 12px; max-width: 700px; width: 90%; max-height: 80%; overflow-y: auto;" onclick="event.stopPropagation()">
                <div style="border-bottom: 2px solid #e9ecef; padding-bottom: 1rem; margin-bottom: 1.5rem;">
                    <h3 style="color: #2d5fa4; margin: 0;">${announcement.title}${importantBadge}</h3>
                    <div style="color: #666; margin-top: 0.5rem;">發布日期：${announcement.date}</div>
                </div>
                <div style="line-height: 1.8; white-space: pre-line; margin-bottom: 2rem;">
                    ${announcement.content}
                </div>
                <div style="text-align: center;">
                    <button class="btn" onclick="this.closest('div[style*=fixed]').remove()">關閉</button>
                </div>
            </div>
        </div>
    `;
    
    document.body.insertAdjacentHTML('beforeend', detailHtml);
}

// 添加公告項目的CSS
const style = document.createElement('style');
style.textContent = `
    .announcement-categories {
        display: flex;
        gap: 1rem;
        margin-bottom: 2rem;
        flex-wrap: wrap;
        justify-content: center;
    }
    
    .announcement-item {
        background: white;
        border: 1px solid #e9ecef;
        border-radius: 8px;
        margin-bottom: 1rem;
        padding: 1.5rem;
        cursor: pointer;
        transition: all 0.2s;
        box-shadow: 0 2px 4px rgba(0,0,0,0.1);
    }
    
    .announcement-item:hover {
        transform: translateY(-2px);
        box-shadow: 0 4px 12px rgba(0,0,0,0.15);
        border-color: #2d5fa4;
    }
    
    .announcement-header {
        display: flex;
        justify-content: space-between;
        align-items: flex-start;
        margin-bottom: 1rem;
    }
    
    .announcement-header h3 {
        margin: 0;
        color: #2d5fa4;
        font-size: 1.2rem;
        flex: 1;
    }
    
    .announcement-preview {
        color: #666;
        line-height: 1.6;
    }
    
    @media (max-width: 768px) {
        .announcement-categories {
            flex-direction: column;
        }
        
        .announcement-header {
            flex-direction: column;
            align-items: flex-start;
        }
        
        .announcement-header .date {
            margin-top: 0.5rem;
        }
    }
`;
document.head.appendChild(style);

// 頁面載入時顯示所有公告
document.addEventListener('DOMContentLoaded', function() {
    displayAnnouncements(announcementsData);
});
