// route/search.js
var express = require("express");
var router = express.Router();

const { PrismaClient } = require("../generated/prisma");
const prisma = new PrismaClient();

router.post("/", async function (req, res, next) {
  try {
    const keyword = req.body.keyword;
    const blog = await prisma.blog.findMany(
      { where: { 
        OR: [ {title: { contains: keyword }} , {text: { contains: keyword }} ],
      },});
    res.render("search", {blog: blog, keyword: keyword});
  } catch (error) {
    console.error(error);
    res.status(500).send("Error searching blogs");
  }
});

module.exports = router;
