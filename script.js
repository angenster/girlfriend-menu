/**
 * 专属女友菜单 - 交互脚本
 * 功能：爱心飘落、点击特效、弹窗交互、滚动动画
 */

// ============================
// 工具函数
// ============================

/**
 * 生成指定范围内的随机数
 */
function random(min, max) {
    return Math.random() * (max - min) + min;
}

/**
 * 从数组中随机取一个元素
 */
function randomPick(arr) {
    return arr[Math.floor(Math.random() * arr.length)];
}

// ============================
// 爱心飘落动画
// ============================

const heartsContainer = document.getElementById('heartsContainer');
const heartEmojis = ['💕', '💖', '💗', '💓', '💝', '❤️', '🩷', '💘', '💞'];

/**
 * 创建一个飘落的爱心
 */
function createFloatingHeart() {
    const heart = document.createElement('div');
    heart.className = 'floating-heart';
    heart.textContent = randomPick(heartEmojis);

    // 随机水平位置（0% - 100%）
    heart.style.left = random(0, 100) + '%';

    // 随机大小
    const size = random(15, 30);
    heart.style.fontSize = size + 'px';

    // 随机动画时长（5-12秒）
    const duration = random(5, 12);
    heart.style.animationDuration = duration + 's';

    // 随机延迟
    heart.style.animationDelay = random(0, 2) + 's';

    // 随机透明度
    heart.style.opacity = random(0.3, 0.7);

    heartsContainer.appendChild(heart);

    // 动画结束后移除元素
    setTimeout(() => {
        heart.remove();
    }, (duration + 2) * 1000);
}

/**
 * 初始化爱心飘落
 */
function initFloatingHearts() {
    // 初始创建一批爱心
    for (let i = 0; i < 15; i++) {
        setTimeout(() => createFloatingHeart(), i * 400);
    }

    // 持续创建新爱心
    setInterval(createFloatingHeart, 1200);
}

// ============================
// 点击爱心特效
// ============================

/**
 * 在指定位置创建点击爱心特效
 */
function createClickHeart(x, y) {
    const heart = document.createElement('div');
    heart.className = 'click-heart';
    heart.textContent = randomPick(heartEmojis);
    heart.style.left = x + 'px';
    heart.style.top = y + 'px';

    // 随机大小
    const size = random(20, 35);
    heart.style.fontSize = size + 'px';

    document.body.appendChild(heart);

    // 动画结束后移除
    setTimeout(() => {
        heart.remove();
    }, 1000);
}

/**
 * 绑定点击爱心特效
 */
function initClickHearts() {
    document.addEventListener('click', (e) => {
        // 创建主爱心
        createClickHeart(e.clientX, e.clientY);

        // 50%概率额外创建小爱心（爆炸效果）
        if (Math.random() > 0.5) {
            setTimeout(() => {
                createClickHeart(e.clientX + random(-20, 20), e.clientY + random(-20, 20));
            }, 100);
        }
    });
}

// ============================
// 弹窗交互
// ============================

const modalOverlay = document.getElementById('modalOverlay');
const modalClose = document.getElementById('modalClose');
const modalBtn = document.getElementById('modalBtn');
const modalEmoji = document.getElementById('modalEmoji');
const modalTitle = document.getElementById('modalTitle');
const modalDesc = document.getElementById('modalDesc');
const modalDetail = document.getElementById('modalDetail');

/**
 * 打开弹窗
 */
function openModal(data) {
    modalEmoji.textContent = data.emoji;
    modalTitle.textContent = data.name;
    modalDesc.textContent = data.desc;
    modalDetail.textContent = data.detail;

    modalOverlay.classList.add('active');
    document.body.style.overflow = 'hidden'; // 禁止背景滚动
}

/**
 * 关闭弹窗
 */
function closeModal() {
    modalOverlay.classList.remove('active');
    document.body.style.overflow = ''; // 恢复滚动
}

/**
 * 初始化弹窗事件
 */
function initModal() {
    // 点击每个菜单项打开弹窗
    document.querySelectorAll('.menu-item').forEach(item => {
        item.addEventListener('click', (e) => {
            // 获取数据
            const emoji = item.querySelector('.item-emoji').textContent;
            const name = item.dataset.name;
            const desc = item.dataset.desc;
            const detail = item.dataset.detail;

            openModal({ emoji, name, desc, detail });
        });
    });

    // 关闭按钮
    modalClose.addEventListener('click', closeModal);

    // 收下按钮
    modalBtn.addEventListener('click', () => {
        // 按钮点击时撒花效果
        const rect = modalBtn.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;

        for (let i = 0; i < 6; i++) {
            setTimeout(() => {
                createClickHeart(
                    centerX + random(-50, 50),
                    centerY + random(-30, 30)
                );
            }, i * 80);
        }

        closeModal();
    });

    // 点击遮罩关闭
    modalOverlay.addEventListener('click', (e) => {
        if (e.target === modalOverlay) {
            closeModal();
        }
    });

    // ESC键关闭
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && modalOverlay.classList.contains('active')) {
            closeModal();
        }
    });
}

// ============================
// 滚动入场动画
// ============================

/**
 * 初始化滚动动画
 * 使用 IntersectionObserver 实现元素进入视口时的动画
 */
function initScrollAnimation() {
    const sections = document.querySelectorAll('.menu-section');

    // 如果浏览器支持 IntersectionObserver
    if ('IntersectionObserver' in window) {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                    // 动画触发后停止观察该元素
                    observer.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.15, // 元素15%进入视口时触发
            rootMargin: '0px 0px -30px 0px'
        });

        sections.forEach(section => {
            observer.observe(section);
        });
    } else {
        // 不支持 IntersectionObserver 的降级处理
        sections.forEach(section => {
            section.classList.add('visible');
        });
    }
}

// ============================
// 菜单项悬停音效提示（视觉反馈）
// ============================

/**
 * 为菜单项添加更丰富的交互反馈
 */
function initItemInteractions() {
    const items = document.querySelectorAll('.menu-item');

    items.forEach(item => {
        // 鼠标移入时轻微放大emoji
        item.addEventListener('mouseenter', () => {
            const emoji = item.querySelector('.item-emoji');
            if (emoji) {
                emoji.style.transform = 'scale(1.2) rotate(-8deg)';
            }
        });

        // 鼠标移出恢复
        item.addEventListener('mouseleave', () => {
            const emoji = item.querySelector('.item-emoji');
            if (emoji) {
                emoji.style.transform = '';
            }
        });

        // 触摸设备上的反馈
        item.addEventListener('touchstart', () => {
            item.style.transform = 'translateY(-3px) scale(0.98)';
        }, { passive: true });

        item.addEventListener('touchend', () => {
            setTimeout(() => {
                item.style.transform = '';
            }, 150);
        }, { passive: true });
    });
}

// ============================
// 标题打字机效果
// ============================

/**
 * 为副标题添加简单的打字机效果
 */
function initTypewriterEffect() {
    const subtitle = document.querySelector('.menu-subtitle');
    if (!subtitle) return;

    const text = subtitle.textContent;
    subtitle.textContent = '';
    subtitle.style.opacity = '1';

    let i = 0;
    const timer = setInterval(() => {
        if (i < text.length) {
            subtitle.textContent += text.charAt(i);
            i++;
        } else {
            clearInterval(timer);
        }
    }, 80);
}

// ============================
// 初始化入口
// ============================

document.addEventListener('DOMContentLoaded', () => {
    // 启动爱心飘落背景
    initFloatingHearts();

    // 启动点击爱心特效
    initClickHearts();

    // 初始化弹窗
    initModal();

    // 初始化滚动动画
    initScrollAnimation();

    // 初始化菜单项交互
    initItemInteractions();

    // 启动打字机效果（稍作延迟）
    setTimeout(initTypewriterEffect, 500);

    // 初始化分享二维码
    initShareQRCode();

    // 控制台彩蛋
    console.log('%c💕 专属女友菜单 💕', 'font-size: 24px; color: #ff6b9d; font-weight: bold;');
    console.log('%c爱你哟~ 快把这份菜单分享给你的那个TA吧！', 'font-size: 14px; color: #ff8fab;');
});

// ============================
// 分享二维码功能（全局作用域）
// ============================

const qrOverlay = document.getElementById('qrOverlay');
const qrContainer = document.getElementById('qrContainer');
const qrUrl = document.getElementById('qrUrl');
let qrCodeObj = null;

/**
 * 打开二维码分享弹窗
 */
function openQRModal() {
    // 获取当前页面URL（部署后会自动变成真实链接）
    const currentUrl = window.location.href;

    // 清空之前的二维码
    qrContainer.innerHTML = '';
    qrUrl.textContent = currentUrl;

    // 生成新二维码
    try {
        qrCodeObj = new QRCode(qrContainer, {
            text: currentUrl,
            width: 180,
            height: 180,
            colorDark: '#ff6b9d',
            colorLight: '#ffffff',
            correctLevel: QRCode.CorrectLevel.M
        });
    } catch (e) {
        qrContainer.innerHTML = '<p style="color:#ff6b9d">二维码生成失败，请直接复制链接分享~</p>';
    }

    qrOverlay.classList.add('active');
    document.body.style.overflow = 'hidden';
}

/**
 * 关闭二维码弹窗
 */
function closeQRModal() {
    qrOverlay.classList.remove('active');
    document.body.style.overflow = '';
}

/**
 * 初始化二维码分享功能
 */
function initShareQRCode() {
    const shareBtn = document.getElementById('shareBtn');
    const qrClose = document.getElementById('qrClose');
    const qrCopyBtn = document.getElementById('qrCopyBtn');

    if (!shareBtn) return;

    // 点击分享按钮
    shareBtn.addEventListener('click', () => {
        openQRModal();
    });

    // 关闭按钮
    if (qrClose) {
        qrClose.addEventListener('click', closeQRModal);
    }

    // 点击遮罩关闭
    if (qrOverlay) {
        qrOverlay.addEventListener('click', (e) => {
            if (e.target === qrOverlay) {
                closeQRModal();
            }
        });
    }

    // 复制链接按钮
    if (qrCopyBtn) {
        qrCopyBtn.addEventListener('click', async () => {
            const url = window.location.href;
            try {
                await navigator.clipboard.writeText(url);
                const originalText = qrCopyBtn.textContent;
                qrCopyBtn.textContent = '已复制 ✅';
                qrCopyBtn.style.background = '#4ade80';
                setTimeout(() => {
                    qrCopyBtn.textContent = originalText;
                    qrCopyBtn.style.background = '';
                }, 2000);
            } catch (err) {
                // 降级方案
                const input = document.createElement('input');
                input.value = url;
                document.body.appendChild(input);
                input.select();
                document.execCommand('copy');
                document.body.removeChild(input);

                const originalText = qrCopyBtn.textContent;
                qrCopyBtn.textContent = '已复制 ✅';
                setTimeout(() => {
                    qrCopyBtn.textContent = originalText;
                }, 2000);
            }
        });
    }
}
