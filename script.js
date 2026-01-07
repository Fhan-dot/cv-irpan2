const toggle = document.getElementById('darkToggle');

// cek mode tersimpan
if (localStorage.getItem('mode') === 'dark') {
    document.body.classList.add('dark');
    toggle.innerHTML = '☀️ Light Mode';
}

toggle.addEventListener('click', () => {
    document.body.classList.toggle('dark');

    if (document.body.classList.contains('dark')) {
        localStorage.setItem('mode', 'dark');
        toggle.innerHTML = '☀️ Light Mode';
    } else {
        localStorage.setItem('mode', 'light');
        toggle.innerHTML = '🌙 Dark Mode';
    }
});
