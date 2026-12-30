document.addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll('.social-btn.gmail').forEach((btn) => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();

            const email = btn.dataset.email || 'zaqdesign41@gmail.com';
            const subject = btn.dataset.subject || 'طلب مشروع - ZAQDESIGN';
            const body = btn.dataset.body || 'مرحباً فريق ZAQDESIGN، أود الاستفسار عن:';
            const mailtoUrl = `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
            const label = btn.querySelector('.gmail-label');
            const rect = btn.getBoundingClientRect();

            const ripple = document.createElement('span');
            ripple.className = 'gmail-ripple';
            const size = Math.max(rect.width, rect.height);
            ripple.style.width = ripple.style.height = `${size}px`;
            ripple.style.left = `${e.clientX ? e.clientX - rect.left : rect.width / 2}px`;
            ripple.style.top = `${e.clientY ? e.clientY - rect.top : rect.height / 2}px`;
            btn.appendChild(ripple);
            setTimeout(() => ripple.remove(), 550);

            if (btn.dataset.ready !== '1') {
                btn.dataset.ready = '1';
                btn.classList.add('is-triggered');
                if (label) {
                    btn.dataset.originalText = label.textContent;
                    label.textContent = 'إرسال';
                }
                return;
            }

            window.location.href = mailtoUrl;

            delete btn.dataset.ready;
            btn.classList.remove('is-triggered');
            if (label && btn.dataset.originalText) {
                label.textContent = btn.dataset.originalText;
            }
        });
    });
});
