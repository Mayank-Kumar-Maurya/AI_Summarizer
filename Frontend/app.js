const formSubmit = document.querySelector("#formSubmit");
const editorContainer = document.querySelector(".editorContainer");
const summText = document.querySelector(".summaryText");




const handleSubmit = async(e)=>
{
    e.preventDefault();

    let transFile = e.target.transFile.files[0];
    let promptMsg = e.target.promptMsg.value;
    
    console.log("click", e.target.promptMsg.value, e.target.transFile.files[0]);

    await callServer(transFile, promptMsg);
}
formSubmit.addEventListener("submit", handleSubmit);

let val = "";
let qu;

const callServer = async(transFile, promptMsg)=>
{
    let newFile = new FormData();
    newFile.append("file", transFile);
    newFile.append("promptMsg", promptMsg);

    const serverURL = 'http://localhost:2222/generate';

    let serverRes = await fetch(serverURL, {
        method: 'POST',
        body: newFile,
    });

    let jsonRes = await serverRes.json();
    let serMsg = jsonRes.message;
    console.log(serMsg);
    summText.innerHTML = serMsg;

    editorContainer.className = 'visible'
    let quill = new Quill("#editor", {
        theme: 'snow'
    });

    qu = quill;
    val = quill.getSemanticHTML();
    console.log(summText)
    console.log("content",quill.getContents());
    console.log("html",quill.getSemanticHTML());
    console.log(quill.getText());
}


// send mail

const btnMail = document.querySelector("#btnMail");

const sendMail = ()=>
{
    let recipient = document.querySelector("#recipientMail").value;
    navigator.clipboard.writeText(qu.getText());
    console.log(qu.getText())
    alert("text copied");
    const autoFill = `mailto:${recipient}?subject=Shared Summary &body=`;
    window.location.href = autoFill;
}

btnMail.addEventListener("click", sendMail);



