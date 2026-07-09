(function () {
    async function initHeader() {
        // Cari container header
        const headerContainer = document.querySelector('header.topbar-shared') || 
                                document.querySelector('header.top-header') || 
                                document.querySelector('header.topbar') ||
                                document.querySelector('header');
        if (!headerContainer) return;

        // Default static data
        let userName = 'Muhammad Dhafin';
        let userRole = 'Calon Mahasiswa';

        // Sinkronisasi data dari backend
        if (typeof fetchAPI === 'function') {
            const token = localStorage.getItem('token');
            if (token) {
                try {
                    const statusRes = await fetchAPI('/portal/status');
                    if (statusRes.success && statusRes.data) {
                        const user = statusRes.data;
                        userName = user.nama_lengkap || userName;
                        
                        if (user.nim) {
                            userRole = `MHS - NIM: ${user.nim}`;
                        } else if (user.status_kelulusan === 'lulus' || user.status_kelulusan === 'aktif') {
                            userRole = 'Calon Mahasiswa (Lulus)';
                        } else {
                            userRole = 'Calon Mahasiswa';
                        }
                    }
                } catch (err) {
                    console.warn('Gagal mengambil status user untuk topbar:', err);
                }
            }
        }

        // Tentukan inisial avatar
        const initials = userName.split(' ')
                                 .map(n => n[0])
                                 .join('')
                                 .substring(0, 2)
                                 .toUpperCase();

        // Tentukan judul berdasarkan file name HTML aktif
        let path = window.location.pathname;
        let page = path.split('/').pop();
        if (!page || page === '') page = 'beranda.html';
        page = decodeURIComponent(page);

        let titleText = 'Portal PMB';
        if (page === 'beranda.html') titleText = 'Beranda';
        else if (page === 'biodata.html') titleText = 'Biodata';
        else if (page === 'formulir.html') titleText = 'Formulir Pendaftaran';
        else if (page === 'dokumen.html') titleText = 'Dokumen Persyaratan';
        else if (page === 'status-pendaftaran.html') titleText = 'Status Pendaftaran';
        else if (page === 'registrasi-ulang.html') titleText = 'Registrasi Ulang';
        else if (page === 'pembayaran-ukt.html') titleText = 'Pembayaran UKT';
        else if (page === 'dashboard-akademik.html') titleText = 'Dashboard Akademik';
        else if (page === 'krs.html') titleText = 'KRS (Kartu Rencana Studi)';
        else if (page === 'khs.html') titleText = 'KHS (Nilai)';
        else if (page === 'transkrip.html') titleText = 'Transkrip Nilai';
        else if (page === 'jadwal.html') titleText = 'Jadwal Kuliah';
        else if (page === 'pengumuman.html' || page === 'pengumuman-detail.html') titleText = 'Pengumuman';
        else if (page === 'forum.html' || page === 'forum-detail.html') titleText = 'Diskusi';
        else if (page === 'keuangan.html' || page === 'keuangan-detail.html') titleText = 'Keuangan';

        // Terapkan class baru
        headerContainer.className = 'topbar-shared';

        // Render template HTML
        headerContainer.innerHTML = `
            <div class="topbar-left">
                <span class="topbar-title">${titleText}</span>
            </div>
            <div class="topbar-right">
                <div class="topbar-icons">
                    <div class="icon-wrapper">
                        <i class="far fa-bell"></i>
                        <span class="notification-dot" style="display: none;"></span>
                    </div>
                    <div class="icon-wrapper">
                        <i class="far fa-envelope"></i>
                    </div>
                </div>
                <div class="topbar-profile" id="topbarProfile">
                    <div class="profile-info">
                        <span class="profile-name">${userName}</span>
                        <span class="profile-role">${userRole}</span>
                    </div>
                    <div class="profile-avatar">${initials}</div>
                    <i class="fas fa-chevron-down dropdown-arrow"></i>
                </div>
            </div>
        `;
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initHeader);
    } else {
        initHeader();
    }
})();
