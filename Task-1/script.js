// _____________________Add_______________________
let idCounter = 0;
const list = [];
document.getElementById('add').addEventListener('click', function(e) {
    e.preventDefault();
    const input = document.getElementById('name_value_pair');
    const inputText=input.value.trim();
    if  (inputText.includes('=')) {
        const [Iname, Ivalue] = inputText.split('=');
        const name = Iname.trim();
        const value = Ivalue.trim();
        if (name && value) {
            const correct = `${name}=${value}`;
            list.push({ id: idCounter++, value: correct });
            renderList();
            input.value = '';
        } }}
    );
function renderList() {
    const ul = document.getElementById('name_value_pair_list');
    ul.innerHTML = '';
    list.forEach((item) => {
        const li = document.createElement('li');
        const checkbox = document.createElement('input');
        checkbox.type = 'checkbox';
        checkbox.setAttribute('data-id', item.id);
        li.appendChild(checkbox);
        li.append(' ' + item.value);
        ul.appendChild(li);
    });
}
// _________________sort by name___________________________
document.getElementById('sort_name').addEventListener('click', function(e) {
    e.preventDefault();
    list.sort((a, b) => {
        const nameA = a.value.split('=')[0].trim().toLowerCase();
        const nameB = b.value.split('=')[0].trim().toLowerCase();
        return nameA.localeCompare(nameB);
    });
    renderList();
});

// _________________sort by value___________________________
document.getElementById('sort_value').addEventListener('click', function(e) {
    e.preventDefault();
    list.sort((a,b)=>{
        const valueA= a.value.split('=')[1].trim().toLowerCase();
        const valueB= b.value.split('=')[1].trim().toLowerCase();
        if(valueA > valueB){
            return 1;
        }if (valueA < valueB){
            return -1;
        }if (valueA === valueB){
            return 0;
        }
    });
    renderList();
})
//_____________________delete__________________________
document.getElementById('delete').addEventListener('click', (e) => {
    e.preventDefault();
    const checkboxes = document.querySelectorAll('input[type="checkbox"]:checked');
    const selectedIds = Array.from(checkboxes)
        .map(cb => parseInt(cb.getAttribute('data-id')))
        .filter(id => !isNaN(id));
    for (const id of selectedIds) {
        const index = list.findIndex(item => item.id === id);
        if (index !== -1) {
            list.splice(index, 1);
        }
    }
    renderList();
});