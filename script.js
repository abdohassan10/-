// script.js

document.addEventListener('DOMContentLoaded', function() {
    // ---------- Mobile Menu Toggle ----------
    const toggleBtn = document.querySelector('.mobile-toggle');
    const navMenu = document.querySelector('.nav-menu');
    if (toggleBtn) {
        toggleBtn.addEventListener('click', () => {
            navMenu.classList.toggle('active');
            // change icon
            const icon = toggleBtn.querySelector('i');
            icon.classList.toggle('fa-bars');
            icon.classList.toggle('fa-times');
        });
    }

    // ---------- Favorite Property Toggle (heart) ----------
    const favButtons = document.querySelectorAll('.fav-toggle');
    favButtons.forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.stopPropagation();  // prevent card click
            const icon = this.querySelector('i');
            icon.classList.toggle('far');
            icon.classList.toggle('fas');
            this.classList.toggle('active');
            // Optional: add animation
        });
    });

    // ---------- Property Card Click: navigate to details ----------
    const propertyCards = document.querySelectorAll('.property-card');
    propertyCards.forEach(card => {
        card.addEventListener('click', function() {
            const url = this.dataset.url;
            if (url) window.location.href = url;
        });
    });

    // ---------- Smooth scrolling for anchor links (if any) ----------
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        });
    });

    // ---------- Form validation demo (for login/register pages) ----------
    const loginForm = document.querySelector('form[data-type="login"]');
    if (loginForm) {
        loginForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const email = document.getElementById('email')?.value;
            const pass = document.getElementById('password')?.value;
            if (!email || !pass) alert('يرجى ملء جميع الحقول');
            else if (!email.includes('@')) alert('البريد الإلكتروني غير صحيح');
            else {
                // simulate redirect to dashboard
                window.location.href = 'dashboard.html';
            }
        });
    }

    // ---------- Password show/hide toggle (for login/register) ----------
    const togglePassword = document.querySelector('.toggle-password');
    if (togglePassword) {
        togglePassword.addEventListener('click', function() {
            const passwordInput = document.getElementById('password');
            const type = passwordInput.getAttribute('type') === 'password' ? 'text' : 'password';
            passwordInput.setAttribute('type', type);
            this.querySelector('i').classList.toggle('fa-eye');
            this.querySelector('i').classList.toggle('fa-eye-slash');
        });
    }

    // ---------- Image upload preview (add-property page) ----------
    const uploadArea = document.querySelector('.upload-area');
    if (uploadArea) {
        const fileInput = document.createElement('input');
        fileInput.type = 'file';
        fileInput.multiple = true;
        fileInput.accept = 'image/*';
        fileInput.style.display = 'none';
        uploadArea.appendChild(fileInput);

        uploadArea.addEventListener('click', () => fileInput.click());
        uploadArea.addEventListener('dragover', (e) => e.preventDefault());
        uploadArea.addEventListener('drop', (e) => {
            e.preventDefault();
            handleFiles(e.dataTransfer.files);
        });
        fileInput.addEventListener('change', () => handleFiles(fileInput.files));

        function handleFiles(files) {
            const previewContainer = document.querySelector('.upload-preview') || document.createElement('div');
            previewContainer.classList.add('upload-preview');
            uploadArea.appendChild(previewContainer);
            for (let file of files) {
                if (file.type.startsWith('image/')) {
                    const reader = new FileReader();
                    reader.onload = (e) => {
                        const img = document.createElement('img');
                        img.src = e.target.result;
                        img.style.width = '80px'; img.style.height = '80px'; img.style.objectFit = 'cover';
                        img.style.borderRadius = '12px'; img.style.margin = '5px';
                        previewContainer.appendChild(img);
                    };
                    reader.readAsDataURL(file);
                }
            }
        }
    }

    // ---------- Search interaction (hero search) ----------
    const searchBtn = document.querySelector('.search-bar .btn-primary');
    if (searchBtn) {
        searchBtn.addEventListener('click', function() {
            const query = document.querySelector('.search-bar input')?.value;
            if (query) alert(`جاري البحث عن: ${query} (محاكاة)`);
            else alert('يرجى إدخال كلمة بحث');
            // redirect to properties page with search param if needed
        });
    }

    // ---------- Dashboard property management actions (edit/delete) ----------
    document.querySelectorAll('.edit-property').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            alert('تعديل العقار (محاكاة)');
        });
    });
    document.querySelectorAll('.delete-property').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            if (confirm('هل أنت متأكد من حذف هذا العقار؟')) {
                btn.closest('.property-card')?.remove();
            }
        });
    });

    // ---------- simple gallery simulation (property-details) ----------
    let mainImage = document.querySelector('.gallery-main img');
    const thumbs = document.querySelectorAll('.gallery-thumb');
    if (thumbs.length && mainImage) {
        thumbs.forEach(thumb => {
            thumb.addEventListener('click', () => {
                mainImage.src = thumb.src.replace('thumb', 'large'); // mock
            });
        });
    }

    // ---------- Button animation on click (ripple effect) ----------
    const buttons = document.querySelectorAll('.btn-primary, .btn-outline');
    buttons.forEach(btn => {
        btn.addEventListener('click', function(e) {
            let ripple = document.createElement('span');
            ripple.classList.add('ripple');
            this.appendChild(ripple);
            let x = e.clientX - e.target.offsetLeft;
            let y = e.clientY - e.target.offsetTop;
            ripple.style.left = `${x}px`;
            ripple.style.top = `${y}px`;
            setTimeout(() => ripple.remove(), 500);
        });
    });
});
// تفعيل معرض الصور في صفحة التفاصيل
const galleryThumbs = document.querySelectorAll('.gallery-thumb');
const mainImage = document.querySelector('.gallery-main img');

if (galleryThumbs.length && mainImage) {
    galleryThumbs.forEach(thumb => {
        thumb.addEventListener('click', function() {
            // إزالة active من كل الصور
            galleryThumbs.forEach(t => t.classList.remove('active'));
            // إضافة active للصورة المختارة
            this.classList.add('active');
            // تغيير الصورة الرئيسية
            mainImage.src = this.src;
            mainImage.alt = this.alt;
        });
    });
}

// نموذج إضافة عقار - معاينة الصور
const uploadArea = document.getElementById('uploadArea');
const uploadPreview = document.getElementById('uploadPreview');

if (uploadArea) {
    const fileInput = document.createElement('input');
    fileInput.type = 'file';
    fileInput.multiple = true;
    fileInput.accept = 'image/*';
    fileInput.style.display = 'none';
    uploadArea.appendChild(fileInput);

    // النقر على منطقة الرفع
    uploadArea.addEventListener('click', () => fileInput.click());

    // سحب وإفلات
    uploadArea.addEventListener('dragover', (e) => {
        e.preventDefault();
        uploadArea.style.background = '#e0f0ff';
    });

    uploadArea.addEventListener('dragleave', () => {
        uploadArea.style.background = '#f0f9ff';
    });

    uploadArea.addEventListener('drop', (e) => {
        e.preventDefault();
        uploadArea.style.background = '#f0f9ff';
        const files = e.dataTransfer.files;
        handleFiles(files);
    });

    fileInput.addEventListener('change', () => {
        handleFiles(fileInput.files);
    });

    function handleFiles(files) {
        uploadPreview.innerHTML = ''; // مسح المعاينة السابقة
        
        Array.from(files).forEach(file => {
            if (file.type.startsWith('image/')) {
                const reader = new FileReader();
                reader.onload = (e) => {
                    const imgContainer = document.createElement('div');
                    imgContainer.style.position = 'relative';
                    
                    const img = document.createElement('img');
                    img.src = e.target.result;
                    img.style.width = '100%';
                    img.style.height = '100px';
                    img.style.objectFit = 'cover';
                    img.style.borderRadius = '15px';
                    
                    const removeBtn = document.createElement('button');
                    removeBtn.innerHTML = '<i class="fas fa-times"></i>';
                    removeBtn.style.position = 'absolute';
                    removeBtn.style.top = '5px';
                    removeBtn.style.right = '5px';
                    removeBtn.style.background = 'red';
                    removeBtn.style.color = 'white';
                    removeBtn.style.border = 'none';
                    removeBtn.style.borderRadius = '50%';
                    removeBtn.style.width = '25px';
                    removeBtn.style.height = '25px';
                    removeBtn.style.cursor = 'pointer';
                    
                    removeBtn.addEventListener('click', () => imgContainer.remove());
                    
                    imgContainer.appendChild(img);
                    imgContainer.appendChild(removeBtn);
                    uploadPreview.appendChild(imgContainer);
                };
                reader.readAsDataURL(file);
            }
        });
    }
}

// حفظ كمسودة في صفحة إضافة عقار
const saveDraftBtn = document.getElementById('saveDraft');
if (saveDraftBtn) {
    saveDraftBtn.addEventListener('click', () => {
        alert('تم حفظ العقار كمسودة بنجاح');
    });
}

// إظهار رقم الهاتف في صفحة التفاصيل
const showPhoneBtn = document.getElementById('showPhone');
if (showPhoneBtn) {
    showPhoneBtn.addEventListener('click', function() {
        this.innerHTML = '<i class="fas fa-phone"></i> +966 50 123 4567';
    });
}

// إضافة إلى المفضلة في صفحة التفاصيل
const addToFavorites = document.getElementById('addToFavorites');
if (addToFavorites) {
    addToFavorites.addEventListener('click', function() {
        const icon = this.querySelector('i');
        icon.classList.toggle('far');
        icon.classList.toggle('fas');
        
        if (icon.classList.contains('fas')) {
            this.style.background = '#ffeeee';
            this.style.borderColor = '#c0392b';
            alert('تمت الإضافة إلى المفضلة');
        } else {
            alert('تمت الإزالة من المفضلة');
        }
    });
}

// تواصل مع المالك
const contactOwner = document.getElementById('contactOwner');
if (contactOwner) {
    contactOwner.addEventListener('click', () => {
        alert('سيتم فتح محادثة مع المالك قريباً');
    });
}

// نموذج الاتصال
const contactForm = document.querySelector('#contactForm');
if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        alert('تم إرسال رسالتك بنجاح، سنتواصل معك قريباً');
    });
}

// تفعيل أزرار تعديل وحذف في لوحة التحكم
document.querySelectorAll('.edit-property').forEach(btn => {
    btn.addEventListener('click', (e) => {
        e.stopPropagation();
        window.location.href = 'add-property.html';
    });
});

document.querySelectorAll('.delete-property').forEach(btn => {
    btn.addEventListener('click', (e) => {
        e.stopPropagation();
        if (confirm('هل أنت متأكد من حذف هذا العقار؟')) {
            btn.closest('.property-item').remove();
        }
    });
});