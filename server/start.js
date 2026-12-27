import express from "express";
import handler from "../api/orders.js";
const app=express();
app.use(express.json({limit:"32kb"}));
app.all("/api/orders",handler);
app.use(express.static("dist"));
app.listen(Number(process.env.PORT||3000),"127.0.0.1");
