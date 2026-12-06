var express = require("express");
var router = express.Router();

const { PrismaClient } = require("../generated/prisma");
const prisma = new PrismaClient();

/* GET home page. */
router.get("/", async function (req, res, next) {
  try {
    const blog = await prisma.blog.findMany();
    res.render("index", { blog: blog });
  } catch (error) {
    console.error(error);
    res.status(500).send("Error fetching data");
  }
});

router.post("/", async function (req, res, next) {
  try {
    await prisma.blog.create({
      data: {
        title: String(req.body.title),
        date: new Date(req.body.date),
        text: String(req.body.text),
      },
    });
    res.redirect("/");
  } catch (error) {
    console.error(error);
    res.status(500).send("Error creating blog");
  }
});

module.exports = router;