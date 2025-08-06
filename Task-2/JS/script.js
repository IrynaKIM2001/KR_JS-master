
const usersDiv= document.getElementById('usersDiv');


fetch('https://jsonplaceholder.typicode.com/users')
    .then(response => response.json())
    .then(users => {
        console.log(users);

        for (const user of users) {
            const div = document.createElement('div');
            div.classList.add('users-container');
            const divInfo = document.createElement('div');
            divInfo.innerText = `
                USER:
                    Id: ${user.id},
                    Name: ${user.name}
                    `
            const link = document.createElement('a');
            link.href = `user-details.html?id=${user.id}`;
            link.classList.add('link');
            link.textContent = 'Show details';
            link.style.display = 'inline-block';
            link.style.marginTop = '10px';
            link.style.border = '1px solid #ccc';
            link.style.color='black';

            div.append(divInfo,link);
            usersDiv.appendChild(div);
    } })
