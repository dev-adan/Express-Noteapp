const express = require("express");
const path = require("path");
const fs = require("fs");
const app = express();
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, "public")));
app.set("view engine", "ejs");

app.get("/", (req, res) => {
  fs.readdir("./files", (err, files) => {
    if (err) throw err;
    res.render("index", { files });
  });
});

app.post("/create", (req, res) => {
  fs.writeFile(
    `./files/${req.body.title.split(" ").join("")}.txt`,
    req.body.details,
    (err) => {
      res.redirect("/");
    }
  );
});

app.get("/file/:filename", (req, res) => {
  fs.readFile(`./files/${req.params.filename}`, "utf-8", (err, data) => {
    res.render("show.ejs", { filename: req.params.filename, filedata: data });
  });
});

app.get("/edit/:filename", (req, res) => {
  fs.readFile(`./files/${req.params.filename}`, "utf-8", (err, data) => {
    res.render("edit.ejs", { filename: req.params.filename, filedata: data });
  });
});

app.post("/edit/:filename", (req, res) => {
  fs.rename(
    `./files/${req.params.filename}`,
    `./files/${req.body.filename}`,
    (err) => {
      if (err) throw err;
    }
  );

  fs.writeFile(
    `./files/${req.params.filename}`,
    req.body.description,
    (err) => {
      res.redirect(`/file/${req.body.filename}`);
    }
  );
});

app.listen(3000, () => {
  console.log("Server is running on port 3000");
});
