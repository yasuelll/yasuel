document.addEventListener('DOMContentLoaded', function() {
    // Элементы DOM
    const backgroundVideo = document.getElementById('backgroundVideo');
    const playPauseBtn = document.getElementById('playPauseBtn');
    const muteBtn = document.getElementById('muteBtn');
    
    // Обработчик кнопки play/pause
    playPauseBtn.addEventListener('click', function() {
        if (backgroundVideo.paused) {
            backgroundVideo.play();
            playPauseBtn.innerHTML = '<i class="fas fa-pause"></i> Пауза';
        } else {
            backgroundVideo.pause();
            playPauseBtn.innerHTML = '<i class="fas fa-play"></i> Воспр.';
        }
    });
    
    // Обработчик кнопки mute/unmute
    muteBtn.addEventListener('click', function() {
        if (backgroundVideo.muted) {
            backgroundVideo.muted = false;
            muteBtn.innerHTML = '<i class="fas fa-volume-up"></i> Звук';
        } else {
            backgroundVideo.muted = true;
            muteBtn.innerHTML = '<i class="fas fa-volume-mute"></i> Без звука';
        }
    });
    
    // Добавляем анимацию для ссылок при загрузке
    const linkItems = document.querySelectorAll('.link-item');
    linkItems.forEach((item, index) => {
        item.style.animationDelay = `${index * 0.1}s`;
        item.style.animation = `fadeIn 0.5s ease-out ${index * 0.1}s both`;
    });
    
    // Параллакс эффект для фона при движении
    document.addEventListener('mousemove', function(e) {
        const moveX = (e.clientX - window.innerWidth / 2) * 0.01;
        const moveY = (e.clientY - window.innerHeight / 2) * 0.01;
        
        backgroundVideo.style.transform = `translate(${moveX}px, ${moveY}px) scale(1.05)`;
    });
    
    // Для мобильных устройств - параллакс при наклоне
    if (window.DeviceOrientationEvent) {
        window.addEventListener('deviceorientation', function(e) {
            const tiltX = e.gamma / 20; // Наклон по горизонтали
            const tiltY = e.beta / 20;  // Наклон по вертикали
            
            backgroundVideo.style.transform = `translate(${tiltX}px, ${tiltY}px) scale(1.05)`;
        });
    }
    
    // Автозапуск видео (для некоторых браузеров требуется)
    backgroundVideo.play().catch(function(error) {
        console.log('Автозапуск видео заблокирован:', error);
    });
});