const coursesData = [
    {
        code: "CS101",
        name: "程式設計入門",
        department: "資訊工程學系",
        type: "必修",
        credits: 3,
        instructor: "林志宏",
        gradeLimit: "大一",
        time: "一 2-4",
        location: "B302",
        capacity: 50,
        enrolled: 45,
        description: "使用 C/C++ 教授基礎程式邏輯與語法。",
        prerequisites: []
    },
    {
        code: "CS102",
        name: "Python 程式實作",
        department: "資訊工程學系",
        type: "選修",
        credits: 2,
        instructor: "陳佩蓉",
        gradeLimit: "大一以上",
        time: "三 3-4",
        location: "B305",
        capacity: 40,
        enrolled: 35,
        description: "實作導向學習 Python 語言與常用函式庫。",
        prerequisites: ["CS101"]
    },
    {
        code: "CS201",
        name: "資料結構",
        department: "資訊工程學系",
        type: "必修",
        credits: 3,
        instructor: "王玉琳",
        gradeLimit: "大二",
        time: "一 5-7",
        location: "B302",
        capacity: 45,
        enrolled: 42,
        description: "涵蓋堆疊、佇列、樹、圖等資料結構與應用。",
        prerequisites: ["CS101"]
    },
    {
        code: "CS305",
        name: "資料庫系統",
        department: "資訊工程學系",
        type: "必修",
        credits: 3,
        instructor: "郭明誠",
        gradeLimit: "大三",
        time: "三 6-8",
        location: "B303",
        capacity: 40,
        enrolled: 38,
        description: "介紹關聯式資料庫、SQL、資料建模與正規化。",
        prerequisites: ["CS201"]
    },
    {
        code: "CS330",
        name: "前端網頁開發",
        department: "資訊工程學系",
        type: "選修",
        credits: 3,
        instructor: "黃惠珊",
        gradeLimit: "大二以上",
        time: "四 2-4",
        location: "B106",
        capacity: 35,
        enrolled: 30,
        description: "使用 HTML/CSS/JavaScript 建立互動網站。",
        prerequisites: ["CS101"]
    },
    {
        code: "CS340",
        name: "機器學習導論",
        department: "資訊工程學系",
        type: "選修",
        credits: 3,
        instructor: "徐正義",
        gradeLimit: "大三以上",
        time: "五 6-8",
        location: "B402",
        capacity: 30,
        enrolled: 28,
        description: "使用 Python 探討監督與非監督學習演算法。",
        prerequisites: ["CS201", "CS102"]
    },
    {
        code: "MG101",
        name: "管理學",
        department: "企業管理學系",
        type: "必修",
        credits: 3,
        instructor: "陳怡君",
        gradeLimit: "大一",
        time: "二 2-4",
        location: "L201",
        capacity: 60,
        enrolled: 55,
        description: "管理學理論、組織設計與領導行為介紹。",
        prerequisites: []
    },
    {
        code: "MG210",
        name: "行銷學",
        department: "企業管理學系",
        type: "必修",
        credits: 3,
        instructor: "林偉翔",
        gradeLimit: "大二",
        time: "三 1-3",
        location: "L202",
        capacity: 55,
        enrolled: 50,
        description: "行銷策略、消費者行為與4P 理論。",
        prerequisites: ["MG101"]
    },
    {
        code: "ENG101",
        name: "英文閱讀與寫作",
        department: "外語學院",
        type: "必修",
        credits: 3,
        instructor: "陳美玲",
        gradeLimit: "大一",
        time: "一 1-3",
        location: "F101",
        capacity: 30,
        enrolled: 28,
        description: "強化學生英文基礎閱讀與寫作能力。",
        prerequisites: []
    },
    {
        code: "ART101",
        name: "藝術概論",
        department: "通識課程",
        type: "通識",
        credits: 2,
        instructor: "趙麗華",
        gradeLimit: "全年級",
        time: "四 1-2",
        location: "H101",
        capacity: 50,
        enrolled: 45,
        description: "認識藝術史與視覺藝術形式。",
        prerequisites: []
    },
    {
        code: "PE101",
        name: "體育：羽球",
        department: "體育課程",
        type: "必修",
        credits: 1,
        instructor: "劉俊賢",
        gradeLimit: "大一",
        time: "一 7-8",
        location: "體育館",
        capacity: 25,
        enrolled: 23,
        description: "羽球技巧入門與基礎對打練習。",
        prerequisites: []
    },
    {
        code: "GE101",
        name: "國文（一）",
        department: "國文課程",
        type: "必修",
        credits: 2,
        instructor: "陳宗翰",
        gradeLimit: "大一",
        time: "一 1-2",
        location: "F301",
        capacity: 40,
        enrolled: 38,
        description: "古典詩文閱讀與現代寫作訓練。",
        prerequisites: []
    },
    {
        code: "EC101",
        name: "經濟學原理",
        department: "經濟學系",
        type: "必修",
        credits: 3,
        instructor: "鄭慧蓉",
        gradeLimit: "大一",
        time: "二 1-3",
        location: "L303",
        capacity: 50,
        enrolled: 47,
        description: "個體與總體經濟的基本概念與模型。",
        prerequisites: []
    }
];

// 模擬課表時間衝突檢查
function checkTimeConflict(time1, time2) {
    if (!time1 || !time2) return false;
    
    const parseTime = (timeStr) => {
        const match = timeStr.match(/([一二三四五六日])\s*(\d+)-(\d+)/);
        if (!match) return null;
        return {
            day: match[1],
            start: parseInt(match[2]),
            end: parseInt(match[3])
        };
    };
    
    const t1 = parseTime(time1);
    const t2 = parseTime(time2);
    
    if (!t1 || !t2 || t1.day !== t2.day) return false;
    
    return !(t1.end < t2.start || t2.end < t1.start);
}

// 檢查先修課程
function checkPrerequisites(courseCode, completedCourses) {
    const course = coursesData.find(c => c.code === courseCode);
    if (!course || !course.prerequisites.length) return true;
    
    return course.prerequisites.every(prereq => 
        completedCourses.includes(prereq)
    );
}
