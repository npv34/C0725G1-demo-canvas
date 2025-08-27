let canvas = document.getElementById("myCanvas");
let ctx = canvas.getContext("2d");

// ve hinh tron
let ball = new Ball(100, -100, 10, "red", 2);
ball.draw();

let ball2 = new Ball(300, -100, 10, "green", 4);
ball2.draw();

let ball3 = new Ball(200, -100, 10, "black", 3);
ball3.draw();




function play(){
    clearScreen();
    ball.move();
    ball2.move();
    ball3.move();
    requestAnimationFrame(play);
}

play();

// xoa man hinh
function clearScreen(){
    ctx.clearRect(0, 0, canvas.width, canvas.height);
}


// // ve hinh chu nhat
// ctx.beginPath(); // bat dau ve
// ctx.rect(200, 400, 150, 20); // ve hinh chu nhat
// ctx.fillStyle = "green"; // xac dinh mau
// ctx.fill(); // to mau
// ctx.closePath(); // ket thuc ve