// 任务列表
const tasks = {
    truth: [
        "说出你最近一次撒谎是什么时候，以及为什么。",
        "如果明天是世界末日，你现在最想给谁打电话？",
        "在场的哪位异性是你觉得最性感的？",
        "你做过的最尴尬的一件事是什么？",
        "说出你最喜欢/最讨厌在场的哪位朋友，并给出理由。",
        "你最近一次偷偷哭泣是什么时候？",
        "你有没有在公共场合不小心放屁或打嗝？",
        "你钱包里有多少现金？展示给大家看。",
        "描述一下你的理想型是什么样子的。",
        "你最不想和谁约会？为什么？"
    ],
    dare: [
        "用慢动作走到房间另一边，然后走回来。",
        "对你联系人列表里的第一个人发一条“我爱你”的短信。",
        "学一种动物的叫声和动作，直到有人猜对。",
        "让在场的某个人为你做一件事（不能是喝酒）。",
        "用你最夸张的表情唱一句歌词。",
        "舔一下自己的手肘（如果做不到，喝两杯）。",
        "在接下来的三轮游戏里，每次说话前都要加上“喵~”。",
        "找一件衣服穿在你头上，直到下一轮游戏。",
        "在地上做五个俯卧撑（或五秒平板支撑）。",
        "闭上眼睛，指向在场的任意一个人，并亲吻TA的手背。"
    ]
};

const drawButton = document.getElementById('draw-button');
const taskTypeText = document.getElementById('task-type');
const taskText = document.getElementById('task-text');
const resultBox = document.getElementById('result-box');

drawButton.addEventListener('click', drawTask);

function drawTask() {
    // 随机选择 'truth' 或 'dare'
    const types = Object.keys(tasks);
    const randomTypeIndex = Math.floor(Math.random() * types.length);
    const selectedType = types[randomTypeIndex]; // 'truth' 或 'dare'

    // 获取该类型下的任务列表
    const taskList = tasks[selectedType];
    // 随机选择一个任务
    const randomTaskIndex = Math.floor(Math.random() * taskList.length);
    const selectedTask = taskList[randomTaskIndex];

    // 更新网页内容
    
    // 清除旧的类型样式并设置新的
    taskTypeText.classList.remove('type-truth', 'type-dare', 'type-placeholder');
    
    if (selectedType === 'truth') {
        taskTypeText.textContent = '真心话！';
        taskTypeText.classList.add('type-truth');
    } else {
        taskTypeText.textContent = '大冒险！';
        taskTypeText.classList.add('type-dare');
    }
    
    taskText.textContent = selectedTask;
    
    // 按钮动画/反馈
    drawButton.textContent = '再抽一次';
    resultBox.style.transform = 'scale(1.05)';
    setTimeout(() => {
        resultBox.style.transform = 'scale(1)';
    }, 100);
}