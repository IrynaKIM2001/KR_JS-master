
const params = new URLSearchParams(window.location.search);
const userId = params.get('id');

fetch(`https://jsonplaceholder.typicode.com/users/${userId}`)
    .then(response => response.json())
    .then(user => {
        const container = document.getElementById('userDetails');
        container.innerText = `
        'id': ${user.id},
        'name': ${user.name},
        'Username': ${user.username},
        'Email': ${user.email}
        `
            const addressDiv = document.createElement('div');
            addressDiv.innerText=`
            'address':
              'street': ${user.address.street},
              'suite': ${user.address.suite},
              'city': ${user.address.city},
              'zipcode': ${user.address.zipcode}
              `
            container.appendChild(addressDiv);

                const geoDiv = document.createElement('div');
                geoDiv.innerText=`
                'geo':
                  'lat': ${user.address.geo.lat},
                  'lng': ${user.address.geo.lng}
                  `
                 addressDiv.appendChild(geoDiv);

                    const containerPhone = document.createElement('div');
                    containerPhone.innerText = `
                    'phone': ${user.phone},
                    'website': ${user.website}
                    `
                    container.appendChild(containerPhone);

                        const companyDiv = document.createElement('div');
                        companyDiv.innerText=`
                        'company':
                            'name': ${user.company.name},
                            'catchPhrase': ${user.company.catchPhrase},
                            'bs': ${user.company.bs}
                            `
                        container.appendChild(companyDiv);

                            document.getElementById('loadPosts').addEventListener('click', () => {
                                fetch(`https://jsonplaceholder.typicode.com/users/${userId}/posts`)
                                    .then(res => res.json())
                                    .then(posts => {
                                        const postList = document.getElementById('postList');
                                        postList.innerHTML = '';

                                        posts.forEach(post => {
                                            const li = document.createElement('li');
                                            li.textContent = post.title;
                                            li.classList.add('li');
                                            postList.appendChild(li);

                                        const postA = document.createElement('a');
                                        postA.href = `post-details.html?postId=${post.id}`;
                                        postA.classList.add('postA');
                                        postA.textContent = 'Show details';
                                        postA.style.display = 'inline-block';
                                        postA.style.marginTop = '10px';
                                        postA.style.border = '1px solid #ccc';
                                        postA.style.color='black';
                                            postA.style.marginLeft = '10px';

                                        li.appendChild(postA);
                                    });   })

                            });

    })