document.addEventListener('DOMContentLoaded', () => {
    
    // 1. Current Year in Footer
    const yearSpan = document.getElementById('current-year');
    if (yearSpan) {
        yearSpan.textContent = new Date().getFullYear();
    }

    // 2. Theme Toggle (JavaScript Feature)
    const themeToggleBtn = document.getElementById('theme-toggle');
    const currentTheme = localStorage.getItem('theme') || 'light';
    
    if (currentTheme === 'dark') {
        document.documentElement.setAttribute('data-theme', 'dark');
    }

    if (themeToggleBtn) {
        themeToggleBtn.addEventListener('click', () => {
            const current = document.documentElement.getAttribute('data-theme');
            if (current === 'dark') {
                document.documentElement.setAttribute('data-theme', 'light');
                localStorage.setItem('theme', 'light');
            } else {
                document.documentElement.setAttribute('data-theme', 'dark');
                localStorage.setItem('theme', 'dark');
            }
        });
    }

    // 3. Form Validation and Submit Mock (Contact Page)
    const contactForm = document.getElementById('contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault(); // Prevent actual submission

            // Mock successful submission
            const submitBtn = contactForm.querySelector('button[type="submit"]');
            submitBtn.disabled = true;
            submitBtn.textContent = "Submitting...";

            setTimeout(() => {
                contactForm.reset();
                submitBtn.disabled = false;
                submitBtn.textContent = "Submit Inquiry";
                document.getElementById('form-success-msg').classList.remove('hidden');
                
                // Hide success message after 5 seconds
                setTimeout(() => {
                    document.getElementById('form-success-msg').classList.add('hidden');
                }, 5000);
            }, 1000);
        });
    }

    // 4. Product Quick View Modal (Products Page)
    const productModal = document.getElementById('product-modal');
    const closeProductModal = document.getElementById('close-product-modal');
    const viewButtons = document.querySelectorAll('.view-product-btn');

    if (productModal && closeProductModal) {
        viewButtons.forEach(btn => {
            btn.addEventListener('click', (e) => {
                const productCard = e.target.closest('.product-card');
                const productName = productCard.querySelector('.product-name').textContent;
                
                document.getElementById('modal-product-name').textContent = productName;
                productModal.classList.add('active');
            });
        });

        closeProductModal.addEventListener('click', () => {
            productModal.classList.remove('active');
        });
    }

    // 5. DOM Structure Visualizer (DOM Structure Requirement)
    const showDomBtn = document.getElementById('show-dom-btn');
    const domModal = document.getElementById('dom-modal');
    const closeDomModal = document.getElementById('close-dom-modal');
    const domTreeContainer = document.getElementById('dom-tree');

    // Function to generate a simple text representation of the DOM tree
    function createDomString(element, depth = 0) {
        let str = "";
        const indent = "  ".repeat(depth);
        
        // Exclude script tags and the modal itself from visualization for cleaner output
        if (element.tagName === 'SCRIPT' || element.id === 'dom-modal') return str;

        // Start tag
        let tagName = element.tagName.toLowerCase();
        let classes = element.className ? ` class="${element.className}"` : '';
        let id = element.id ? ` id="${element.id}"` : '';
        
        str += `${indent}<${tagName}${id}${classes}>\n`;

        // Check if there are children
        let hasElementChildren = false;
        
        for (let child of element.childNodes) {
            if (child.nodeType === Node.ELEMENT_NODE) {
                hasElementChildren = true;
                str += createDomString(child, depth + 1);
            } else if (child.nodeType === Node.TEXT_NODE) {
                const text = child.textContent.trim();
                // Only print text if there are no element children, or keep it simple
                if (text && !hasElementChildren && text.length < 50) {
                    str += `${indent}  ${text}\n`;
                }
            }
        }

        // End tag (only if it's not a self-closing tag for visual simplicity)
        const selfClosing = ['img', 'br', 'hr', 'input', 'meta', 'link'];
        if (!selfClosing.includes(tagName)) {
            str += `${indent}</${tagName}>\n`;
        }

        return str;
    }

    if (showDomBtn && domModal && domTreeContainer) {
        showDomBtn.addEventListener('click', () => {
            // Generate the DOM tree string starting from the body
            const domString = createDomString(document.body);
            domTreeContainer.textContent = domString;
            domModal.classList.add('active');
        });

        closeDomModal.addEventListener('click', () => {
            domModal.classList.remove('active');
        });
    }

    // Generic Modal Close on Outside Click
    window.addEventListener('click', (e) => {
        if (e.target.classList.contains('modal-overlay')) {
            e.target.classList.remove('active');
        }
    });

});
