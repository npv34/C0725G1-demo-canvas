class Ball{
    _x;
    _y;
    _radius;
    _color;
    _canvas;
    _ctx;
    _flag;
    _speed;

    constructor(x, y, radius, color, speed) {
        this._x = x;
        this._y = y;
        this._radius = radius;
        this._color = color;
        this._canvas = document.getElementById("myCanvas");
        this._ctx = this._canvas.getContext("2d");
        this._flag = "top";
        this._speed = speed;
    }

    draw(){
        this._ctx.beginPath(); // bat dau ve
        this._ctx.arc(this._x, this._y, this._radius, 0, Math.PI * 2); // ve hinh tron
        // ve to mau
        this._ctx.fillStyle = this._color; // xac dinh mau
        this._ctx.fill(); // to mau
        this._ctx.closePath(); // ket thuc ve
    }

    // di chuyen len tren
    moveTop(){
        this._y -= this._speed;
        this.draw();
    }

    // di chuyen dua tren flag
    move(){
        if (this._y <= this._radius) {
            this._flag = "bottom";
        }else if (this._y + this._radius >= this._canvas.height) {
            this._flag = "top";
        }


        switch (this._flag){
            case "top":
                this.moveTop();
                break;
            case "bottom":
                this.moveBottom();
                break;
        }
    }

    // di chuyen xuong duoi
    moveBottom(){
        if (this._y - this._radius >= this._canvas.height) {
            this._y = -100;
        }
        this._y += this._speed;
        this.draw();
    }
}