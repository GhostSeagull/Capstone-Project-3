import express from "express";
import bodyParser from "body-parser";
import session from "express-session";

const app = express();
const port = 3000;


const contentPost1 =`Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, 
                    when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, 
                    but also the leap into electronic typesetting, remaining essentially unchanged. It was popularised in the 1960s with the release of Letraset sheets containing 
                    Lorem Ipsum passages, and more recently with desktop publishing software like Aldus PageMaker including versions of Lorem Ipsum.`;

const contentPost2 =`It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout. 
                    The point of using Lorem Ipsum is that it has a more-or-less normal distribution of letters, as opposed to using 'Content here, content here', 
                    making it look like readable English.`;

const contentPost3 =`Contrary to popular belief, Lorem Ipsum is not simply random text. It has roots in a piece of classical Latin literature from 45 BC, making it over 2000 years old. 
                    Richard McClintock, a Latin professor at Hampden-Sydney College in Virginia, looked up one of the more obscure Latin words, consectetur, from a Lorem Ipsum passage, 
                    and going through the cites of the word in classical literature, discovered the undoubtable source.`;
const contentPost4 =`There are many variations of passages of Lorem Ipsum available, but the majority have suffered alteration 
                    in some form, by injected humour, or randomised words which don't look even slightly believable. 
                    If you are going to use a passage of Lorem Ipsum, you need to be sure there isn't anything embarrassing 
                    hidden in the middle of text.`;




/*I have header.ejs and footer.ejs, I need to pass head title, styles and h1 in each render*/

app.use(session({
    secret: "secreto",
    resave: false,
    saveUninitialized: true
}));
app.use(express.static("public"));
app.use(bodyParser.urlencoded({ extended: true }));


app.get("/", (req, res) => {
    //Create an username with a timestamp
    if(!req.session.username){
        req.session.username = "user_" + Date.now();
    }

    if (!req.session.posts) {
        req.session.posts = [
            { id: 1, title: "What is Lorem Ipsum?", content: contentPost1, author: "default" },
            { id: 2, title: "Why do we use it?", content: contentPost2, author: "default" },
            { id: 3, title: "Where does it come from?", content: contentPost3, author: "default" },
            { id: 4, title: "Where can I get some?", content: contentPost4, author: "default" }
        ];
    }

    res.render("index.ejs", {
        headTitle: "Pablo's Blog Web Application",
        styles: ["/styles/general.css", "/styles/index.css"],
        h1: `Pablo's Blog, feel free to <a href="/create">create</a>, edit and delete all the posts you wish`,
        posts: req.session.posts || [],
        username: req.session.username || ""
    });
});

app.get("/create", (req, res) => {
    res.render("form.ejs", {
            headTitle: "Create posts",
            styles: ["/styles/general.css", "/styles/form.css"],
            h1: `Creating Post`
        });
});

app.get("/edit/:id", (req, res) => {
    const id = Number(req.params.id); //Convert string to number
    const post = (req.session.posts||[]).find(p => p.id === id);
    if(post && post.author === req.session.username){
        
        res.render("form.ejs", {
            headTitle: "Edit posts",
            styles: ["/styles/general.css", "/styles/form.css"],
            h1: `Editing Post`,
            id: post.id,
            title: post.title,
            content: post.content
        });
    }else{
        res.redirect("/");
    }
});

//This is in case the user creates a post or edits one, since he can join the create page without going to the index,
// I initialize the different sessions here too, obviously the best thing would be to redirect in case the user hasn't reached index in my opinion.

app.post("/submit", (req, res) => {
    if(req.body.id){
        let post = req.session.posts.find(p => p.id === Number(req.body.id));
        post.title = req.body.title;
        post.content = req.body.content;
    }else{
        //Create an username with a timestamp
        if(!req.session.username){
            req.session.username = "user_" + Date.now();
        }

        if (!req.session.posts) {
            req.session.posts = [
                { id: 1, title: "What is Lorem Ipsum?", content: contentPost1, author: null },
                { id: 2, title: "Why do we use it?", content: contentPost2, author: null },
                { id: 3, title: "Where does it come from?", content: contentPost3, author: null },
                { id: 4, title: "Where can I get some?", content: contentPost4, author: null }
            ];
        }

        req.session.posts.push({
            id: Date.now(),
            title: req.body.title,
            content: req.body.content,
            author: req.session.username
        });
    }
    res.redirect("/");
})


app.get("/delete/:id", (req, res) => {
    const id = Number(req.params.id); //Convert string to number
    const post = (req.session.posts || []).find(p => p.id === id);

    if (post && post.author === req.session.username) {
        req.session.posts = (req.session.posts || []).filter(p => p.id !== id);
    }

    res.redirect("/");
});

app.listen(port, () => {
    console.log(`Listening on port ${port}`);
});