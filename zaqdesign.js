document.addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll('.social-btn.gmail').forEach((btn) => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();

            const email = btn.dataset.email || 'zaqdesign41@gmail.com';
            const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(email)}`;
            const mailtoUrl = `mailto:${email}`;
            const label = btn.querySelector('.gmail-label');
            const rect = btn.getBoundingClientRect();

            // موجة ضغط (Effect)
            const ripple = document.createElement('span');
            ripple.className = 'gmail-ripple';
            const size = Math.max(rect.width, rect.height);
            ripple.style.width = ripple.style.height = `${size}px`;
            ripple.style.left = `${e.clientX ? e.clientX - rect.left : rect.width / 2}px`;
            ripple.style.top = `${e.clientY ? e.clientY - rect.top : rect.height / 2}px`;
            btn.appendChild(ripple);
            setTimeout(() => ripple.remove(), 550);

            // الكبسة الأولى: تحوّل الزر إلى "إرسال" مع توهج
            if (btn.dataset.ready !== '1') {
                btn.dataset.ready = '1';
                btn.classList.add('is-triggered');
                if (label) {
                    btn.dataset.originalText = label.textContent;
                    label.textContent = 'إرسال';
                }
                return;
            }

            // الكبسة الثانية (إرسال): يحوّل مباشرة إلى Gmail
            const opened = window.open(gmailUrl, '_blank', 'noopener,noreferrer');
            if (!opened) {
                window.location.href = mailtoUrl;
            }

            // إعادة الزر لحالته الطبيعية
            delete btn.dataset.ready;
            btn.classList.remove('is-triggered');
            if (label && btn.dataset.originalText) {
                label.textContent = btn.dataset.originalText;
            }
        });
    });
});