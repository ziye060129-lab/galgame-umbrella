/**
 * Galgame - 伞
 * 一个简单的视觉小说网页游戏
 */

// ========== DOM 元素 ==========
const bgLayer = document.getElementById('background-layer');
const fadeOverlay = document.getElementById('fade-overlay');
const dialogBox = document.getElementById('dialog-box');
const dialogText = document.getElementById('dialog-text');
const dialogIndicator = document.getElementById('dialog-indicator');
const choicesContainer = document.getElementById('choices-container');
const choice1Btn = document.getElementById('choice-1');
const choice2Btn = document.getElementById('choice-2');
const endingContainer = document.getElementById('ending-container');
const endingTextEl = document.getElementById('ending-text');
const restartBtn = document.getElementById('restart-btn');

// ========== 游戏状态 ==========
// 'start'       - 初始对话
// 'choices'     - 显示选项
// 'transitioning' - 黑屏过渡中
// 'result'      - 结果显示对话
// 'ending'      - 结局画面
let currentState = 'start';

// 当前结局文字（从 result 点击时使用）
let pendingEndingText = '';

// ========== 辅助函数 ==========

/** 设置背景图片 */
function setBackground(imageName) {
    bgLayer.style.backgroundImage = 'url("' + imageName + '")';
}

/** 显示对话框 */
function showDialog(text) {
    dialogText.textContent = text;
    dialogBox.classList.remove('hidden');
    dialogIndicator.style.display = 'block';
}

/** 隐藏对话框 */
function hideDialog() {
    dialogBox.classList.add('hidden');
}

/** 隐藏对话框指示器 */
function hideIndicator() {
    dialogIndicator.style.display = 'none';
}

/** 显示选项按钮 */
function showChoices() {
    choice1Btn.textContent = '带伞，说不定今天可能会下雨';
    choice2Btn.textContent = '不带伞，很明显今天不会下雨';
    choicesContainer.classList.remove('hidden');
}

/** 隐藏选项按钮 */
function hideChoices() {
    choicesContainer.classList.add('hidden');
}

/** 显示结局画面 */
function showEnding(text) {
    endingTextEl.textContent = text;
    endingContainer.classList.remove('hidden');

    // 强制动画重新播放（解决 display:none 切换后动画不重置的问题）
    var animatedElements = endingContainer.querySelectorAll('#ending-gameover, #ending-text, #restart-btn');
    animatedElements.forEach(function (el) {
        el.style.animation = 'none';
        // 强制回流
        el.offsetHeight;
        el.style.animation = '';
    });
}

/** 隐藏结局画面 */
function hideEnding() {
    endingContainer.classList.add('hidden');
}

// ========== 黑屏过渡 ==========

/**
 * 执行黑屏过渡动画
 * @param {string} newBg      - 新背景图片文件名
 * @param {string} dialogMsg  - 过渡后显示的对话
 * @param {string} endingMsg  - 对话点击后显示的结局文字
 */
function doTransition(newBg, dialogMsg, endingMsg) {
    currentState = 'transitioning';
    hideChoices();
    hideIndicator();

    // 第一阶段：淡出到黑色（CSS transition 0.8s）
    fadeOverlay.classList.add('active');

    // 800ms 后切换背景（此时已完全黑屏）
    setTimeout(function () {
        setBackground(newBg);
    }, 800);

    // 2800ms（800ms淡出 + 2000ms黑屏停留）后开始淡入
    setTimeout(function () {
        fadeOverlay.classList.remove('active');
    }, 2800);

    // 3600ms（2800ms + 800ms淡入）后显示新对话
    setTimeout(function () {
        showDialog(dialogMsg);
        pendingEndingText = endingMsg;
        currentState = 'result';
    }, 3600);
}

// ========== 初始化 / 重置 ==========

function initGame() {
    setBackground('晴天1.jpg');
    showDialog('今天天气看起来很不错，你觉得要不要带伞');
    hideChoices();
    hideEnding();
    fadeOverlay.classList.remove('active');
    pendingEndingText = '';
    currentState = 'start';
}

// ========== 事件处理 ==========

// 点击对话框
dialogBox.addEventListener('click', function () {
    if (currentState === 'start') {
        // 第一次点击：显示选项
        hideIndicator();
        showChoices();
        currentState = 'choices';
    } else if (currentState === 'result') {
        // 结果显示后点击：进入结局
        hideDialog();
        hideChoices();
        showEnding(pendingEndingText);
        currentState = 'ending';
    }
    // 其他状态下点击对话框不做任何事
});

// 选项1：带伞
choice1Btn.addEventListener('click', function () {
    if (currentState !== 'choices') {
        return;
    }
    doTransition(
        '晴天2.jpg',
        '看来今天没有下雨，伞有点重但是不耽搁',
        '你带了伞，但今天没有下雨。'
    );
});

// 选项2：不带伞
choice2Btn.addEventListener('click', function () {
    if (currentState !== 'choices') {
        return;
    }
    doTransition(
        '下雨.jpg',
        '下雨了，我被淋湿了，今天真是糟糕的一天',
        '你没有带伞，被淋成了落汤鸡。'
    );
});

// 重新开始按钮
restartBtn.addEventListener('click', function () {
    initGame();
});

// ========== 启动游戏 ==========
initGame();
