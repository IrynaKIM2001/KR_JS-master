const params = new URLSearchParams(window.location.search);
const postId = params.get('postId');


fetch(`https://jsonplaceholder.typicode.com/posts/${postId}`)
    .then(response => response.json())
    .then(post => {
        const containerPost = document.getElementById('postsDiv');
        containerPost.innerHTML  = '';

            const postDiv = document.createElement('div');
            postDiv.innerText = `
            'id': ${post.id},
        'title': ${post.title},
        'body': ${post.body}
      `
            containerPost.appendChild(postDiv);


        fetch(`https://jsonplaceholder.typicode.com/posts/${postId}/comments`)
            .then(response => response.json())
            .then(comment => {
                const commentsList = document.createElement('ul');

                comment.forEach(comment => {
                    const li = document.createElement('li');
                    li.innerText = `
                    Comment:
             'id': ${comment.id},
             'name': ${comment.name},
             'email':${comment.email},
             'body': ${comment.body}
            `;
                    commentsList.appendChild(li);
                });

                containerPost.appendChild(commentsList);
            })
    })

