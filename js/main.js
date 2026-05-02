// Mühendislik Eğitim Platformu - Ana JavaScript Dosyası
// Bu dosya, uygulamanın tüm ana işlevlerini içerir

// Sayfa yüklendiğinde çalışacak fonksiyonlar
document.addEventListener('DOMContentLoaded', function() {
    initApp();
});

// Uygulama başlangıç fonksiyonu
function initApp() {
    // Veritabanı başlangıç verilerini yükle
    initDatabase();
    
    // İstatistikleri güncelle
    updateStatistics();
    
    // Öne çıkan üniversiteleri göster
    displayFeaturedUniversities();
    
    // Kullanıcı oturumunu kontrol et
    checkUserSession();
}

// Yerel depolama başlangıç verileri
function initDatabase() {
    // Üniversiteler için yerel depolama kontrolü
    if (!localStorage.getItem('universities')) {
        const universities = [
            { id: 1, name: 'Atatürk Üniversitesi', city: 'Erzurum' },
            { id: 2, name: 'İstanbul Teknik Üniversitesi', city: 'İstanbul' },
            { id: 3, name: 'Orta Doğu Teknik Üniversitesi', city: 'Ankara' },
            { id: 4, name: 'Boğaziçi Üniversitesi', city: 'İstanbul' },
            { id: 5, name: 'Ankara Üniversitesi', city: 'Ankara' }
        ];
        localStorage.setItem('universities', JSON.stringify(universities));
    }

    // Fakülteler için yerel depolama kontrolü
    if (!localStorage.getItem('faculties')) {
        const faculties = [
            { id: 1, name: 'Mühendislik Fakültesi', universityId: 1 },
            { id: 2, name: 'Mühendislik Fakültesi', universityId: 2 },
            { id: 3, name: 'Mühendislik Fakültesi', universityId: 3 },
            { id: 4, name: 'Mühendislik Fakültesi', universityId: 4 },
            { id: 5, name: 'Mühendislik Fakültesi', universityId: 5 }
        ];
        localStorage.setItem('faculties', JSON.stringify(faculties));
    }

    // Bölümler için yerel depolama kontrolü
    if (!localStorage.getItem('departments')) {
        const departments = [
            { id: 1, name: 'Bilgisayar Mühendisliği', facultyId: 1 },
            { id: 2, name: 'Elektrik-Elektronik Mühendisliği', facultyId: 1 },
            { id: 3, name: 'Makine Mühendisliği', facultyId: 1 },
            { id: 4, name: 'İnşaat Mühendisliği', facultyId: 1 },
            { id: 5, name: 'Endüstri Mühendisliği', facultyId: 2 },
            { id: 6, name: 'Bilgisayar Mühendisliği', facultyId: 2 },
            { id: 7, name: 'Elektrik Mühendisliği', facultyId: 2 },
            { id: 8, name: 'Makine Mühendisliği', facultyId: 2 }
        ];
        localStorage.setItem('departments', JSON.stringify(departments));
    }

    // Kurslar için yerel depolama kontrolü
    if (!localStorage.getItem('courses')) {
        const courses = [
            {
                id: 1,
                universityId: 1,
                facultyId: 1,
                departmentId: 1,
                name: 'Veri Yapıları ve Algoritmalar',
                code: 'BM101',
                year: 1,
                type: 'zorunlu',
                description: 'Bu ders, temel veri yapıları (diziler, bağlı listeler, ağaçlar, grafiklar) ve algoritma analizini kapsar.',
                status: 'onaylandi'
            },
            {
                id: 2,
                universityId: 1,
                facultyId: 1,
                departmentId: 2,
                name: 'Devre Teorisi',
                code: 'EE201',
                year: 2,
                type: 'zorunlu',
                description: 'Elektrik devrelerinin analizi ve tasarımı için temel kavramlar.',
                status: 'onaylandi'
            },
            {
                id: 3,
                universityId: 1,
                facultyId: 1,
                departmentId: 3,
                name: 'Termodinamik',
                code: 'ME101',
                year: 1,
                type: 'zorunlu',
                description: 'Enerji dönüşümleri ve ısı transferi konularını kapsar.',
                status: 'onaylandi'
            },
            {
                id: 4,
                universityId: 2,
                facultyId: 2,
                departmentId: 6,
                name: 'Nesne Yönelimli Programlama',
                code: 'BM102',
                year: 1,
                type: 'zorunlu',
                description: 'Java ve C++ dillerinde nesne yönelimli programlama teknikleri.',
                status: 'onaylandi'
            },
            {
                id: 5,
                universityId: 2,
                facultyId: 2,
                departmentId: 7,
                name: 'Sinyaller ve Sistemler',
                code: 'EE301',
                year: 3,
                type: 'zorunlu',
                description: 'Sinyal işleme ve sistem analizi temelleri.',
                status: 'onaylandi'
            }
        ];
        localStorage.setItem('courses', JSON.stringify(courses));
    }

    // Kullanıcılar için yerel depolama kontrolü
    if (!localStorage.getItem('users')) {
        const users = [
            {
                id: 1,
                name: 'Admin Kullanıcı',
                email: 'admin@platform.com',
                password: 'admin123',
                role: 'admin',
                studentId: null
            },
            {
                id: 2,
                name: 'Ahmet Yılmaz',
                email: 'ahmet@example.com',
                password: 'sifre123',
                role: 'student',
                studentId: '2021001'
            }
        ];
        localStorage.setItem('users', JSON.stringify(users));
    }

    // Kullanıcı yorumları için yerel depolama kontrolü
    if (!localStorage.getItem('reviews')) {
        const reviews = [
            {
                id: 1,
                userName: 'Mehmet Demir',
                date: '2026-01-15',
                rating: 5,
                comment: 'Harika bir platform! Mühendislik öğrencileri için çok faydalı kaynaklar bulunuyor.'
            },
            {
                id: 2,
                userName: 'Ayşe Kaya',
                date: '2026-02-20',
                rating: 4,
                comment: 'Genel olarak iyi bir platform. Kurs ekleme özelliği çok işime yarıyor.'
            },
            {
                id: 3,
                userName: 'Ali Çelik',
                date: '2026-03-10',
                rating: 5,
                comment: 'Üniversite seçiminde bana çok yardımcı oldu. Teşekkürler!'
            }
        ];
        localStorage.setItem('reviews', JSON.stringify(reviews));
    }

    // Medya kaynakları için yerel depolama kontrolü
    if (!localStorage.getItem('media')) {
        const media = [
            {
                id: 1,
                courseId: 1,
                channelName: 'Kodlama Egzersizleri',
                description: 'Veri yapıları Giriş - Bağlı Listeler',
                link: '#',
                likes: 150,
                dislikes: 5
            },
            {
                id: 2,
                courseId: 1,
                channelName: 'Algorithm TV',
                description: 'Ağaçlar ve Grafik Algoritmaları',
                link: '#',
                likes: 89,
                dislikes: 3
            },
            {
                id: 3,
                courseId: 1,
                channelName: 'Mühendis Akademi',
                description: 'Big O Notation Açıklaması',
                link: '#',
                likes: 200,
                dislikes: 10
            }
        ];
        localStorage.setItem('media', JSON.stringify(media));
    }

    // Site puanı için yerel depolama kontrolü
    if (!localStorage.getItem('siteRating')) {
        localStorage.setItem('siteRating', '4.5');
    }
}

// İstatistikleri güncelle
function updateStatistics() {
    const courses = JSON.parse(localStorage.getItem('courses')) || [];
    const departments = JSON.parse(localStorage.getItem('departments')) || [];
    const universities = JSON.parse(localStorage.getItem('universities')) || [];
    const siteRating = localStorage.getItem('siteRating') || '0';

    // Sayfa içeriğinde elementler varsa güncelle
    const totalCoursesEl = document.getElementById('totalCourses');
    const totalDepartmentsEl = document.getElementById('totalDepartments');
    const totalUniversitiesEl = document.getElementById('totalUniversities');
    const siteRatingEl = document.getElementById('siteRating');

    if (totalCoursesEl) totalCoursesEl.textContent = courses.length;
    if (totalDepartmentsEl) totalDepartmentsEl.textContent = departments.length;
    if (totalUniversitiesEl) totalUniversitiesEl.textContent = universities.length;
    if (siteRatingEl) siteRatingEl.textContent = siteRating;
}

// Öne çıkan üniversiteleri göster
function displayFeaturedUniversities() {
    const container = document.getElementById('featuredUniversities');
    if (!container) return;

    const universities = JSON.parse(localStorage.getItem('universities')) || [];
    
    // İlk 4 üniversiteyi göster
    const featured = universities.slice(0, 4);
    
    container.innerHTML = featured.map(uni => `
        <div class="university-card" onclick="selectUniversity(${uni.id})">
            <div class="university-name">${uni.name}</div>
            <div class="university-location">${uni.city}</div>
        </div>
    `).join('');
}

// Üniversite seçimi (filtreleme için)
function selectUniversity(universityId) {
    localStorage.setItem('selectedUniversity', universityId);
    window.location.href = 'pages/universiteler.html';
}

// Kullanıcı oturumunu kontrol et
function checkUserSession() {
    const currentUser = localStorage.getItem('currentUser');
    if (currentUser) {
        const user = JSON.parse(currentUser);
        updateLoginButton(user);
    }
}

// Giriş yap button durumunu güncelle
function updateLoginButton(user) {
    const loginBtn = document.querySelector('.btn-primary');
    if (!loginBtn) return;

    if (user) {
        if (user.role === 'admin') {
            loginBtn.href = 'pages/admin.html';
            loginBtn.textContent = 'Yönetici Paneli';
        } else {
            loginBtn.href = 'pages/ogrenci.html';
            loginBtn.textContent = 'Öğrenci Paneli';
        }
    }
}

// Kullanıcı girişi kontrol et
function loginUser(email, password) {
    const users = JSON.parse(localStorage.getItem('users')) || [];
    
    const user = users.find(u => u.email === email && u.password === password);
    
    if (user) {
        localStorage.setItem('currentUser', JSON.stringify(user));
        return user;
    }
    
    return null;
}

// Kullanıcı kaydı oluştur
function registerUser(name, studentId, email, password) {
    const users = JSON.parse(localStorage.getItem('users')) || [];
    
    // E-posta kontrolü
    if (users.find(u => u.email === email)) {
        return { success: false, message: 'Bu e-posta adresi zaten kayıtlı.' };
    }
    
    // Öğrenci no kontrolü
    if (studentId && users.find(u => u.studentId === studentId)) {
        return { success: false, message: 'Bu öğrenci numarası zaten kayıtlı.' };
    }
    
    const newUser = {
        id: users.length + 1,
        name: name,
        email: email,
        password: password,
        role: 'student',
        studentId: studentId || null
    };
    
    users.push(newUser);
    localStorage.setItem('users', JSON.stringify(users));
    
    localStorage.setItem('currentUser', JSON.stringify(newUser));
    
    return { success: true, user: newUser };
}

// Çıkış yap
function logoutUser() {
    localStorage.removeItem('currentUser');
    window.location.href = '../index.html';
}

// Kurs ekle
function addCourse(courseData) {
    const courses = JSON.parse(localStorage.getItem('courses')) || [];
    const currentUser = JSON.parse(localStorage.getItem('currentUser'));
    
    const newCourse = {
        id: courses.length + 1,
        ...courseData,
        contentType: courseData.contentType || null,
        sourceLink: courseData.sourceLink || null,
        addedBy: currentUser ? currentUser.id : null,
        status: 'beklemede'
    };
    
    courses.push(newCourse);
    localStorage.setItem('courses', JSON.stringify(courses));
    
    return newCourse;
}

// Onay bekleyen kursları getir
function getPendingCourses() {
    const courses = JSON.parse(localStorage.getItem('courses')) || [];
    return courses.filter(c => c.status === 'beklemede');
}

// Tüm onaylı kursları getir
function getApprovedCourses() {
    const courses = JSON.parse(localStorage.getItem('courses')) || [];
    return courses.filter(c => c.status === 'onaylandi');
}

// Kurs durumunu güncelle
function updateCourseStatus(courseId, status) {
    const courses = JSON.parse(localStorage.getItem('courses')) || [];
    
    const courseIndex = courses.findIndex(c => c.id === courseId);
    if (courseIndex !== -1) {
        courses[courseIndex].status = status;
        localStorage.setItem('courses', JSON.stringify(courses));
        return true;
    }
    
    return false;
}

// Kullanıcının kurslarını getir
function getUserCourses() {
    const currentUser = JSON.parse(localStorage.getItem('currentUser'));
    if (!currentUser) return [];
    
    const courses = JSON.parse(localStorage.getItem('courses')) || [];
    return courses.filter(c => c.addedBy === currentUser.id);
}

// Yorum ekle
function addReview(name, rating, comment) {
    const reviews = JSON.parse(localStorage.getItem('reviews')) || [];
    
    const newReview = {
        id: reviews.length + 1,
        userName: name,
        date: new Date().toISOString().split('T')[0],
        rating: rating,
        comment: comment
    };
    
    reviews.unshift(newReview);
    localStorage.setItem('reviews', JSON.stringify(reviews));
    
    return newReview;
}

// Tüm yorumları getir
function getReviews() {
    return JSON.parse(localStorage.getItem('reviews')) || [];
}

// Beğeni güncelle
function updateMediaLike(mediaId, isLike) {
    const mediaItems = JSON.parse(localStorage.getItem('media')) || [];
    
    const mediaIndex = mediaItems.findIndex(m => m.id === mediaId);
    if (mediaIndex !== -1) {
        if (isLike) {
            mediaItems[mediaIndex].likes += 1;
        } else {
            mediaItems[mediaIndex].dislikes += 1;
        }
        
        localStorage.setItem('media', JSON.stringify(mediaItems));
        return mediaItems[mediaIndex];
    }
    
    return null;
}

// Medya öğelerini sırala (beğeni sayısına göre)
function sortMediaByLikes(mediaItems) {
    return [...mediaItems].sort((a, b) => b.likes - a.likes);
}

// Kurs detaylarını getir
function getCourseDetails(courseId) {
    const courses = JSON.parse(localStorage.getItem('courses')) || [];
    return courses.find(c => c.id === parseInt(courseId));
}

// Medya öğelerini getir
function getMediaByCourse(courseId) {
    const mediaItems = JSON.parse(localStorage.getItem('media')) || [];
    return mediaItems.filter(m => m.courseId === parseInt(courseId));
}

// Filtreleme fonksiyonları
function filterCourses(filters) {
    let courses = getApprovedCourses();
    
    if (filters.universityId) {
        courses = courses.filter(c => c.universityId === filters.universityId);
    }
    
    if (filters.facultyId) {
        courses = courses.filter(c => c.facultyId === filters.facultyId);
    }

    if (filters.departmentId) {
        courses = courses.filter(c => c.departmentId === filters.departmentId);
    }
    
    if (filters.year) {
        courses = courses.filter(c => c.year === filters.year);
    }
    
    if (filters.type) {
        courses = courses.filter(c => c.type === filters.type);
    }
    
    if (filters.search) {
        const searchLower = filters.search.toLowerCase();
        courses = courses.filter(c => 
            c.name.toLowerCase().includes(searchLower) ||
            c.code.toLowerCase().includes(searchLower)
        );
    }
    
    return courses;
}

// Yardımcı fonksiyon: Element ID ile element getir
function getElement(id) {
    return document.getElementById(id);
}

// Yardımcı fonksiyon: Form verilerini al
function getFormData(formId) {
    const form = document.getElementById(formId);
    if (!form) return {};
    
    const formData = new FormData(form);
    const data = {};
    
    for (let [key, value] of formData.entries()) {
        data[key] = value;
    }
    
    return data;
}

// Yardımcı fonksiyon: Form sıfırla
function resetForm(formId) {
    const form = document.getElementById(formId);
    if (form) {
        form.reset();
    }
}

// Uyarı mesajı göster
function showAlert(message, type = 'success') {
    const alertDiv = document.createElement('div');
    alertDiv.className = `alert alert-${type}`;
    alertDiv.textContent = message;
    
    const container = document.querySelector('.main-content');
    if (container) {
        container.insertBefore(alertDiv, container.firstChild);
        
        // 3 saniye sonra kaldır
        setTimeout(() => {
            alertDiv.remove();
        }, 3000);
    }
}

// Yıldız derecelendirmesi oluştur
function createStars(rating, interactive = false) {
    let stars = '';
    for (let i = 1; i <= 5; i++) {
        if (i <= rating) {
            stars += '★';
        } else {
            stars += '☆';
        }
    }
    return stars;
}

// tarih formatla
function formatDate(dateString) {
    const date = new Date(dateString);
    return date.toLocaleDateString('tr-TR');
}

// Arama çubuğu sıfırlama ve filtreleme fonksiyonu
function handleSearch(searchValue) {
    if (!searchValue || searchValue.trim() === '') {
        applyFilters();
        return;
    }
    applyFilters();
}

// Üniversite değişiminde fakülte ve bölüm sıfırlama fonksiyonu
function handleUniversityChange(universityId) {
    const faculties = JSON.parse(localStorage.getItem('faculties')) || [];
    const departments = JSON.parse(localStorage.getItem('departments')) || [];
    
    const facultySelect = document.getElementById('filterFaculty') || document.getElementById('faculty');
    const departmentSelect = document.getElementById('filterDepartment') || document.getElementById('department');
    
    if (facultySelect) {
        facultySelect.innerHTML = '<option value="">Fakülte seçin</option>';
        if (universityId) {
            const filteredFaculties = faculties.filter(f => f.universityId === parseInt(universityId));
            filteredFaculties.forEach(fac => {
                const option = document.createElement('option');
                option.value = fac.id;
                option.textContent = fac.name;
                facultySelect.appendChild(option);
            });
        }
    }
    
    if (departmentSelect) {
        departmentSelect.innerHTML = '<option value="">Bölüm seçin</option>';
    }
}

// Kurs gönderme fonksiyonu - contentType ve sourceLink dahil
function submitCourse(courseData) {
    const courses = JSON.parse(localStorage.getItem('courses')) || [];
    const currentUser = JSON.parse(localStorage.getItem('currentUser'));
    
    const newCourse = {
        id: courses.length + 1,
        universityId: courseData.universityId,
        facultyId: courseData.facultyId,
        departmentId: courseData.departmentId,
        name: courseData.name,
        code: courseData.code,
        year: courseData.year,
        type: courseData.type,
        description: courseData.description || '',
        contentType: courseData.contentType || null,
        sourceLink: courseData.sourceLink || null,
        addedBy: currentUser ? currentUser.id : null,
        status: 'beklemede'
    };
    
    courses.push(newCourse);
    localStorage.setItem('courses', JSON.stringify(courses));
    
    return newCourse;
}