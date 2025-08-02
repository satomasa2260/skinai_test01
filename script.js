// FAQアコーディオン機能
document.addEventListener('DOMContentLoaded', function() {
    const faqItems = document.querySelectorAll('.faq-item');
    
    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');
        
        question.addEventListener('click', () => {
            // 他のアイテムを閉じる
            faqItems.forEach(otherItem => {
                if (otherItem !== item) {
                    otherItem.classList.remove('active');
                }
            });
            
            // クリックされたアイテムの開閉を切り替え
            item.classList.toggle('active');
        });
    });
    
    // フォーム送信処理
    const contactForm = document.querySelector('.contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // フォームデータの取得
            const formData = new FormData(this);
            const name = formData.get('name');
            const email = formData.get('email');
            const message = formData.get('message');
            
            // 簡単なバリデーション
            if (!name || !email) {
                alert('お名前とメールアドレスは必須です。');
                return;
            }
            
            // 送信処理（実際の実装ではサーバーに送信）
            console.log('フォーム送信:', { name, email, message });
            
            // 送信完了メッセージ
            alert('お問い合わせありがとうございます。\n後日、担当者よりご連絡いたします。');
            
            // フォームをリセット
            this.reset();
        });
    }
    
    // CTAボタンのクリックイベント
    const ctaButtons = document.querySelectorAll('.cta-button, .submit-button');
    ctaButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            if (this.classList.contains('submit-button')) {
                return; // フォーム送信ボタンは既に処理済み
            }
            
            e.preventDefault();
            
            // お問い合わせフォームまでスムーズスクロール
            const contactSection = document.querySelector('.contact');
            if (contactSection) {
                contactSection.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
    
    // スムーズスクロール（アンカーリンク用）
    const anchorLinks = document.querySelectorAll('a[href^="#"]');
    anchorLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href').substring(1);
            const targetElement = document.getElementById(targetId);
            
            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
    
    // スクロール時のアニメーション
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);
    
    // アニメーション対象の要素を監視
    const animatedElements = document.querySelectorAll('.feature-item, .recommendation-item, .testimonial-item');
    animatedElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
    
    // ヘッダーの背景変更（スクロール時）
    let lastScrollTop = 0;
    window.addEventListener('scroll', function() {
        const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
        
        if (scrollTop > 100) {
            document.body.classList.add('scrolled');
        } else {
            document.body.classList.remove('scrolled');
        }
        
        lastScrollTop = scrollTop;
    });
    
    // レスポンシブ対応の追加機能
    function handleResize() {
        const isMobile = window.innerWidth <= 768;
        const isSmallMobile = window.innerWidth <= 480;
        
        // モバイル時のタッチ操作最適化
        if (isMobile) {
            document.body.classList.add('mobile');
        } else {
            document.body.classList.remove('mobile');
        }
        
        // 小型モバイル時の追加最適化
        if (isSmallMobile) {
            document.body.classList.add('small-mobile');
        } else {
            document.body.classList.remove('small-mobile');
        }
        
        // 横向きモードの検出
        if (window.innerWidth > window.innerHeight && window.innerWidth <= 768) {
            document.body.classList.add('landscape');
        } else {
            document.body.classList.remove('landscape');
        }
    }
    
    // 初期化とリサイズ時の処理
    handleResize();
    window.addEventListener('resize', handleResize);
    window.addEventListener('orientationchange', function() {
        setTimeout(handleResize, 100);
    });
    
    // タッチデバイスでのホバー効果無効化
    if ('ontouchstart' in window) {
        document.body.classList.add('touch-device');
    }
});

// 追加のスタイル（CSSで制御できない場合のJavaScript補完）
const additionalStyles = `
    .scrolled .hero {
        background: rgba(255, 255, 255, 0.95);
        backdrop-filter: blur(10px);
    }
    
    .faq-item {
        transition: all 0.3s ease;
    }
    
    .faq-item.active {
        box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
    }
`;

// スタイルを適用
const styleSheet = document.createElement('style');
styleSheet.textContent = additionalStyles;
document.head.appendChild(styleSheet); 