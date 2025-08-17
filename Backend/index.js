require("dotenv").config();

const express = require("express");
const app = express();
const fs = require("fs-extra");
const manmoth = require("mammoth");
const multer = require("multer");
const { textAi } = require("./utils/AIFun");
const mammoth = require("mammoth");
const upload = multer({dest: 'uploads/'});
const cors = require("cors");


const port = 2222;
app.use(express.json());
app.use(express.urlencoded({extended: true}));
app.use(cors());


app.post("/", (req, res)=>
{
    res.status(200).json({message: "hi client"});
});

app.post("/generate", upload.single("file"), async(req, res)=>
{
    try {
        
        let file = req.file;
        let {promptMsg} = req.body;
        console.log("body msg",promptMsg, file);
        // console.log("body msg",req.body);

        let extratedText = "";

        let filePath = file.path;
        if(file.originalname.endsWith('.txt'))
        {
            extratedText = fs.readFileSync(filePath, "utf-8");
        }
        else
        if(file.originalname.endsWith('.docx'))
        {
            const mamRes = await mammoth.extractRawText({path: filePath});
            extratedText = mamRes.value;
        }
        else
        {
            res.status(400).json({errMsg: "filetype should be only .txt or .docx"});
        }
        console.log("extracted text: ",extratedText);
        let AIGen = await textAi(promptMsg, extratedText);

        console.log(AIGen);
        res.status(200).json({message: AIGen.content});
        //  res.status(200).json({message: "ok"});

    } catch (error) {
        console.log(error);
        res.status(500).json({errMsg: error});
    }
})

app.listen(port, ()=>
{
    console.log("connected to server at port", port);
});
