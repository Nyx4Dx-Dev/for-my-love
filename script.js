const envelope = document.getElementById("envelope");
const letterPage = document.getElementById("letterPage");

const message = document.getElementById("message");

const letterContent = document.getElementById("letterContent");
const questionPage = document.getElementById("questionPage");
const resultPage = document.getElementById("resultPage");

const nextBtn = document.getElementById("nextBtn");
const yesBtn = document.getElementById("yesBtn");
const noBtn = document.getElementById("noBtn");

const resultTitle = document.getElementById("resultTitle");
const resultText = document.getElementById("resultText");

const text = `มอเน่งงงง
🌷✨
มีบางอย่างที่เค้าอยากบอกอ้วน...
เค้าก็ไม่คิดหรอกว่า คนที่บังเอิญเจอ
จะทำให้เค้าชอบและตั้งใจรักได้มากแบบนี้
อ้วนรู้มั้ย เค้าคิดถึงอ้วนมากจริงๆ
เวลาที่ไม่ได้คุยด้วยกัน เค้าติดอ้วนมากๆ
สุดท้ายนี้ เค้าอยากถามอ้วนว่า....
เป็นแฟนกับเค้ามั้ยอ้วน ❤️`;

let index = 0;
let opened = false;
let noCount = 0;

// เปิดซอง
envelope.addEventListener("click", () => {

    if (opened) return;

    opened = true;

    document.querySelector(".letter-preview").style.transform =
"translate(-50%,-120px)";

    setTimeout(() => {

        envelope.style.display="none";

    letterPage.classList.add("show");

    message.innerHTML="";
    index=0;

    typeWriter();

},900);

});

// พิมพ์ข้อความ
function typeWriter() {

    if (index < text.length) {

        message.innerHTML += text.charAt(index);

        index++;

        setTimeout(typeWriter, 80);

    }

}

// ไปหน้าคำถาม
nextBtn.addEventListener("click", () => {

    letterContent.style.display = "none";

    questionPage.style.display = "block";

});

// ปุ่ม NO ขยับหนี 2 ครั้ง
noBtn.addEventListener("mouseenter", () => {

    if (noCount >= 2) return;

    noCount++;

    noBtn.style.position = "relative";

    noBtn.style.left = (Math.random() * 120 - 60) + "px";

    noBtn.style.top = (Math.random() * 60 - 30) + "px";

});

// กด YES
yesBtn.addEventListener("click", () => {

    sendAnswer("YES ❤️");

    questionPage.style.display = "none";

    resultPage.style.display = "block";

    resultTitle.innerHTML = "❤️ เย้ ❤️";

    resultText.innerHTML = "ตั้งแต่นี้ไป...<br><br>เราเป็นแฟนกันแล้วนะ 😊";

});

// กด NO
noBtn.addEventListener("click", () => {

    sendAnswer("NO 🙂");

    questionPage.style.display = "none";

    resultPage.style.display = "block";

    resultTitle.innerHTML = "😊";

    resultText.innerHTML = "ขอบคุณที่ตอบอย่างจริงใจ<br><br>อย่างน้อยเค้าก็ดีใจที่ได้บอกความรู้สึกออกไป";

});
function sendAnswer(answer){

    emailjs.send(
        "service_5zaqlfa",
        "template_kzryx57",
        {
            answer: answer,
            time: new Date().toLocaleString("th-TH")
        }
    )
    .then(function(response){

        console.log("ส่งสำเร็จ", response);

    })
    .catch(function(error){

        console.error("ส่งไม่สำเร็จ", error);

    });

}