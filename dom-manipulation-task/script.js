// ============================================
// 1. DYNAMIC LIST
// ============================================
const itemInput = document.getElementById('itemInput');
const addItemBtn = document.getElementById('addItemBtn');
const itemList = document.getElementById('itemList');

addItemBtn.addEventListener('click', function() {
    const itemText = itemInput.value.trim();
    
    if (itemText === '') {
        alert('Silakan masukkan item terlebih dahulu!');
        return;
    }
    
    // Membuat elemen <li> menggunakan document.createElement()
    const listItem = document.createElement('li');
    
    // Membuat span untuk teks item
    const itemSpan = document.createElement('span');
    itemSpan.textContent = itemText;
    
    // Membuat tombol hapus
    const deleteBtn = document.createElement('button');
    deleteBtn.textContent = 'Hapus';
    deleteBtn.className = 'delete-btn';
    
    // Event handler untuk tombol hapus
    deleteBtn.addEventListener('click', function() {
        // Menggunakan remove() untuk menghapus elemen
        listItem.remove();
    });
    
    // Menambahkan span dan tombol ke dalam <li>
    listItem.appendChild(itemSpan);
    listItem.appendChild(deleteBtn);
    
    // Menambahkan <li> ke dalam <ul> menggunakan appendChild()
    itemList.appendChild(listItem);
    
    // Mengosongkan input
    itemInput.value = '';
    itemInput.focus();
});

// Menambahkan event listener untuk Enter key pada input
itemInput.addEventListener('keypress', function(e) {
    if (e.key === 'Enter') {
        addItemBtn.click();
    }
});

// ============================================
// 2. BACKGROUND COLOR CHANGER
// ============================================
const redBtn = document.getElementById('redBtn');
const greenBtn = document.getElementById('greenBtn');
const blueBtn = document.getElementById('blueBtn');

redBtn.addEventListener('click', function() {
    document.body.style.backgroundColor = '#e74c3c';
});

greenBtn.addEventListener('click', function() {
    document.body.style.backgroundColor = '#27ae60';
});

blueBtn.addEventListener('click', function() {
    document.body.style.backgroundColor = '#3498db';
});

// ============================================
// 3. COUNTER
// ============================================
const counterValue = document.getElementById('counterValue');
const incrementBtn = document.getElementById('incrementBtn');
const decrementBtn = document.getElementById('decrementBtn');
const resetBtn = document.getElementById('resetBtn');

let counter = 0;

incrementBtn.addEventListener('click', function() {
    counter++;
    counterValue.textContent = counter;
});

decrementBtn.addEventListener('click', function() {
    counter--;
    counterValue.textContent = counter;
});

resetBtn.addEventListener('click', function() {
    counter = 0;
    counterValue.textContent = counter;
});

// ============================================
// 4. TOGGLE SHOW/HIDE
// ============================================
const toggleBtn = document.getElementById('toggleBtn');
const toggleParagraph = document.getElementById('toggleParagraph');

toggleBtn.addEventListener('click', function() {
    // Menggunakan classList.toggle() untuk menambah/menghapus class
    toggleParagraph.classList.toggle('hidden');
    
    // Alternatif menggunakan style.display (dikomentari):
    // if (toggleParagraph.style.display === 'none') {
    //     toggleParagraph.style.display = 'block';
    // } else {
    //     toggleParagraph.style.display = 'none';
    // }
});

