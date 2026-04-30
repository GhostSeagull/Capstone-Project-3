const modal = document.getElementById("modal");
const modalTitle = document.getElementById("modal-title");
const modalConfirm = document.getElementById("modal-confirm");
const modalCancel = document.getElementById("modal-cancel");


let posts = document.querySelectorAll(".post");
let buttonsDelete = document.querySelectorAll(".btn-delete");


posts.forEach(post => {
    post.addEventListener("click", () => {
        const isOpened = post.classList.contains("open");
        posts.forEach(post => {post.classList.remove("open")});
        if(!isOpened){
            post.classList.add("open");
        }
    });
});

buttonsDelete.forEach(btn => {
    btn.addEventListener("click", (e) => {
        e.preventDefault();  
        
        modalTitle.textContent = btn.dataset.title;
        modalConfirm.href = btn.href;  
        
        modal.classList.add("open");  
    });
});

modalCancel.addEventListener("click", () => {
    modal.classList.remove("open"); 
});


modal.addEventListener("click", (e) => {
    if (e.target === modal) { 
        modal.classList.remove("open");
    }
});