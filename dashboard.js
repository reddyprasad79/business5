// ===== Dashboard JavaScript =====

// ===== DOM Elements =====
const sidebar = document.getElementById('sidebar');
const dropdowns = document.querySelectorAll('.dropdown');
const isAdmin = document.querySelector('.dashboard-layout') !== null;

// ===== Sidebar Toggle =====
function toggleSidebar() {
    if (sidebar) {
        sidebar.classList.toggle('collapsed');
        localStorage.setItem('sidebarCollapsed', sidebar.classList.contains('collapsed'));
    }
}

function toggleMobileSidebar() {
    if (sidebar) {
        sidebar.classList.toggle('mobile-open');
    }
}

// Load sidebar state (admin only)
if (isAdmin && localStorage.getItem('sidebarCollapsed') === 'true') {
    sidebar?.classList.add('collapsed');
}

// Close mobile sidebar on outside click
document.addEventListener('click', (e) => {
    if (sidebar?.classList.contains('mobile-open') && 
        !sidebar.contains(e.target) && 
        !e.target.closest('.mobile-menu-btn')) {
        sidebar.classList.remove('mobile-open');
    }
});

// ===== Dropdown Toggle =====
function toggleDropdown(dropdown) {
    dropdown.classList.toggle('active');
}

// Close dropdowns on outside click
document.addEventListener('click', (e) => {
    dropdowns.forEach(dropdown => {
        if (!dropdown.contains(e.target)) {
            dropdown.classList.remove('active');
        }
    });
});

// ===== Modal Functions =====
function openModal(modalName) {
    const modal = document.getElementById(modalName + 'Modal');
    if (modal) {
        modal.classList.add('active');
        document.body.style.overflow = 'hidden';
    }
}

function closeModal(modalName) {
    const modal = document.getElementById(modalName + 'Modal');
    if (modal) {
        modal.classList.remove('active');
        document.body.style.overflow = '';
    }
}

// Close modal on overlay click
document.querySelectorAll('.modal-overlay').forEach(overlay => {
    overlay.addEventListener('click', (e) => {
        if (e.target === overlay) {
            overlay.classList.remove('active');
            document.body.style.overflow = '';
        }
    });
});

// Close modal on escape key
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        document.querySelectorAll('.modal-overlay.active').forEach(modal => {
            modal.classList.remove('active');
        });
        document.body.style.overflow = '';
    }
});

// ===== Chart Buttons =====
document.querySelectorAll('.chart-actions').forEach(actionGroup => {
    actionGroup.querySelectorAll('.chart-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            actionGroup.querySelectorAll('.chart-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
        });
    });
});

// ===== Filter Buttons =====
document.querySelectorAll('.portfolio-filter, .filter-group').forEach(filterGroup => {
    filterGroup.querySelectorAll('.filter-btn, .chart-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            filterGroup.querySelectorAll('.filter-btn, .chart-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            
            const filter = btn.getAttribute('data-filter');
            if (filter) {
                filterItems(filter);
            }
        });
    });
});

function filterItems(category) {
    const items = document.querySelectorAll('.project-card, .table-row');
    items.forEach(item => {
        const itemCategory = item.getAttribute('data-category');
        if (category === 'all' || !itemCategory || itemCategory === category) {
            item.style.display = '';
            item.style.opacity = '1';
        } else {
            item.style.opacity = '0';
            setTimeout(() => {
                item.style.display = 'none';
            }, 300);
        }
    });
}

// ===== Table Search =====
const searchInputs = document.querySelectorAll('.search-box input, .table-search input');
searchInputs.forEach(input => {
    input.addEventListener('input', (e) => {
        const searchTerm = e.target.value.toLowerCase();
        const tableRows = document.querySelectorAll('tbody tr');
        
        tableRows.forEach(row => {
            const text = row.textContent.toLowerCase();
            row.style.display = text.includes(searchTerm) ? '' : 'none';
        });
    });
});

// ===== User Filter (Admin Users Page) =====
function filterUsers() {
    const searchInput = document.querySelector('.search-box input');
    const roleFilter = document.getElementById('roleFilter');
    const statusFilter = document.getElementById('statusFilter');
    
    const searchTerm = searchInput?.value.toLowerCase() || '';
    const roleValue = roleFilter?.value || 'all';
    const statusValue = statusFilter?.value || 'all';
    
    const rows = document.querySelectorAll('tbody tr');
    
    rows.forEach(row => {
        const text = row.textContent.toLowerCase();
        const role = row.getAttribute('data-role');
        const status = row.getAttribute('data-status');
        
        const matchesSearch = text.includes(searchTerm);
        const matchesRole = roleValue === 'all' || role === roleValue;
        const matchesStatus = statusValue === 'all' || status === statusValue;
        
        if (matchesSearch && matchesRole && matchesStatus) {
            row.style.display = '';
        } else {
            row.style.display = 'none';
        }
    });
}

// ===== Chat Functionality =====
function selectChat(element) {
    // Remove active from all chats
    document.querySelectorAll('.message-item').forEach(item => {
        item.classList.remove('active');
    });
    
    // Add active to clicked chat
    element.classList.add('active');
    
    // Update chat header
    const name = element.querySelector('.message-item-name').textContent;
    const chatUserName = document.querySelector('.chat-user-name');
    if (chatUserName) {
        chatUserName.textContent = name;
    }
}

function sendMessage() {
    const input = document.querySelector('.chat-input input');
    const messagesContainer = document.querySelector('.chat-messages');
    
    if (!input || !messagesContainer || !input.value.trim()) return;
    
    const messageHTML = `
        <div class="chat-message sent">
            <div class="chat-message-bubble">
                <p>${input.value}</p>
                <span class="chat-message-time">Just now</span>
            </div>
            <div class="chat-message-avatar">
                <i class="fas fa-user"></i>
            </div>
        </div>
    `;
    
    messagesContainer.insertAdjacentHTML('beforeend', messageHTML);
    input.value = '';
    
    // Scroll to bottom
    messagesContainer.scrollTop = messagesContainer.scrollHeight;
    
    // Simulate reply after 1 second
    setTimeout(() => {
        const replyHTML = `
            <div class="chat-message">
                <div class="chat-message-avatar">
                    <i class="fas fa-user"></i>
                </div>
                <div class="chat-message-bubble">
                    <p>Thanks for your message! I'll get back to you soon.</p>
                    <span class="chat-message-time">Just now</span>
                </div>
            </div>
        `;
        messagesContainer.insertAdjacentHTML('beforeend', replyHTML);
        messagesContainer.scrollTop = messagesContainer.scrollHeight;
    }, 1500);
}

// Send message on Enter key
document.querySelector('.chat-input input')?.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        sendMessage();
    }
});

// ===== Notifications =====
function showNotification(message, type = 'success') {
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <div class="notification-content">
            <i class="fas ${type === 'success' ? 'fa-check-circle' : type === 'error' ? 'fa-exclamation-circle' : 'fa-info-circle'}"></i>
            <span>${message}</span>
        </div>
    `;
    
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        padding: 16px 24px;
        background: ${type === 'success' ? '#10b981' : type === 'error' ? '#ef4444' : '#6366f1'};
        color: white;
        border-radius: 12px;
        display: flex;
        align-items: center;
        gap: 12px;
        z-index: 10000;
        animation: slideInRight 0.3s ease;
        box-shadow: 0 10px 40px rgba(0, 0, 0, 0.3);
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideOutRight 0.3s ease forwards';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// Add notification animation styles
const style = document.createElement('style');
style.textContent = `
    @keyframes slideInRight {
        from { transform: translateX(100%); opacity: 0; }
        to { transform: translateX(0); opacity: 1; }
    }
    @keyframes slideOutRight {
        from { transform: translateX(0); opacity: 1; }
        to { transform: translateX(100%); opacity: 0; }
    }
`;
document.head.appendChild(style);

// ===== Form Submissions =====
document.querySelectorAll('form').forEach(form => {
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        showNotification('Changes saved successfully!', 'success');
    });
});

// ===== Animated Counters =====
function animateCounter(element, target) {
    let current = 0;
    const increment = target / 50;
    const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
            element.textContent = target.toLocaleString();
            clearInterval(timer);
        } else {
            element.textContent = Math.floor(current).toLocaleString();
        }
    }, 30);
}

// Animate stat values on load
document.querySelectorAll('.stat-value').forEach(stat => {
    const text = stat.textContent;
    const value = parseInt(text.replace(/[^0-9]/g, ''));
    if (value && !text.includes('$')) {
        animateCounter(stat, value);
    }
});

// ===== Progress Bars Animation =====
document.querySelectorAll('.progress-fill').forEach(bar => {
    const width = bar.style.width;
    bar.style.width = '0';
    setTimeout(() => {
        bar.style.width = width;
    }, 500);
});

// ===== Chart Bars Animation =====
document.querySelectorAll('.chart-bar').forEach((bar, index) => {
    const height = bar.style.height;
    bar.style.height = '0';
    setTimeout(() => {
        bar.style.height = height;
    }, 100 + (index * 100));
});

// ===== Toggle Switches =====
document.querySelectorAll('.toggle-switch input').forEach(toggle => {
    toggle.addEventListener('change', (e) => {
        const setting = e.target.closest('.settings-row')?.querySelector('h4')?.textContent;
        const enabled = e.target.checked;
        showNotification(`${setting} ${enabled ? 'enabled' : 'disabled'}`, 'success');
    });
});

// ===== Delete Confirmation =====
function confirmDelete(message = 'Are you sure you want to delete this item?') {
    return confirm(message);
}

// Delete buttons
document.querySelectorAll('.btn-icon.delete, .delete-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
        e.preventDefault();
        if (confirmDelete()) {
            const row = btn.closest('tr');
            if (row) {
                row.style.opacity = '0';
                setTimeout(() => row.remove(), 300);
            }
            showNotification('Item deleted successfully', 'success');
        }
    });
});

// ===== Export Function =====
function exportData(format = 'csv') {
    showNotification(`Exporting data as ${format.toUpperCase()}...`, 'info');
}

// ===== Date Range Filter =====
document.querySelectorAll('.date-range-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        document.querySelectorAll('.date-range-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        showNotification(`Showing data for: ${btn.textContent}`, 'info');
    });
});

// ===== Pagination =====
document.querySelectorAll('.pagination-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        if (!btn.classList.contains('active') && !btn.disabled) {
            document.querySelectorAll('.pagination-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
        }
    });
});

// ===== Keyboard Shortcuts =====
document.addEventListener('keydown', (e) => {
    // Ctrl/Cmd + K for search
    if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        document.querySelector('.search-box input')?.focus();
    }
    
    // Ctrl/Cmd + B for sidebar toggle
    if ((e.ctrlKey || e.metaKey) && e.key === 'b') {
        e.preventDefault();
        toggleSidebar();
    }
});

// ===== Initialize =====
document.addEventListener('DOMContentLoaded', () => {
    // Add animation classes
    document.querySelectorAll('.stat-card, .chart-card, .table-card').forEach((el, index) => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        setTimeout(() => {
            el.style.transition = 'all 0.5s ease';
            el.style.opacity = '1';
            el.style.transform = 'translateY(0)';
        }, 100 + (index * 100));
    });
    
    console.log('Dashboard initialized successfully!');
});

// ===== Theme Toggle (Optional) =====
function toggleTheme() {
    document.body.classList.toggle('light-theme');
    const isLight = document.body.classList.contains('light-theme');
    localStorage.setItem('theme', isLight ? 'light' : 'dark');
}

// Load saved theme
if (localStorage.getItem('theme') === 'light') {
    document.body.classList.add('light-theme');
}