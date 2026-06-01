const express = require('express');
const router = express.Router();

const {chat} = require("../controller/chat");

router.post("/chat", chat);

module.exports = router;