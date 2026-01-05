class Car{
    constructor(x,y, width, height, type,speed = 2){
        this.x = x;
        this.y = y;
        this.width= width;
        this.height = height;
        this.type = type

        this.polygon = [];
        this.useBrain = this.type === "AI";
        if(this.type !== "Computer"){
            this.sensor = new Sensor(this);
            this.brain = new NeuralNetwork(
                [this.sensor.rays,6, 4]
            );

        }
        this.control = new Control(this);

        this.maxSpeed = speed;
        this.speed = 0;
        this.acceleration = 0.1;
        this.friction = 0.05;
        this.angle = 0;

        this.isDamaged = false;
    }
    update(border, traffic){
        this.polygon = this.#polygonCreator();
        if(!this.isDamaged){
            this.#moveCar();
            this.isDamaged = this.#getDamaged(this.polygon, border, traffic);
        }
        if(this.sensor){
            this.sensor.update(border, traffic);
            const offset = this.sensor.intersect.map(s=>s===null?0:1-s.offset);

            const outputs = NeuralNetwork.feedforward(this.brain, offset);

            if(this.useBrain){
                this.control.forward = outputs[0]
                this.control.left = outputs[1]
                this.control.right = outputs[2]
                this.control.backward= outputs[3]
            }
        }
    }
    draw(ctx, color = "blue", sensor){
        if(this.isDamaged){
            ctx.fillStyle = "gray";
        }
        else{
            ctx.fillStyle = color;
            
        }
        ctx.beginPath();
        ctx.moveTo(this.polygon[0].x, this.polygon[0].y)
        for (let i = 1; i < this.polygon.length; i++) {
            ctx.lineTo(this.polygon[i].x, this.polygon[i].y);
        }
        ctx.fill();
        ctx.closePath()
        if(this.sensor && sensor){
            this.sensor.draw(ctx)
        }
    }
    #getDamaged(poly, border, traffic){
        for (let i = 0; i < border.length; i++) {
            if(carIntersection(poly, border[i])) return true
        }
        for (let i = 0; i < traffic.length; i++) {
            if(carIntersection(poly, traffic[i].polygon)) return true
        }
         return false
    }
    #moveCar(){

        if(this.control.forward){
            this.speed -= this.acceleration
        }
        if(this.control.backward){
            this.speed += this.acceleration
        }
        if(this.speed >= this.maxSpeed/2){
            this.speed = this.maxSpeed/2
        }
        if(this.speed <= -this.maxSpeed){
            this.speed = -this.maxSpeed
        }
        if(this.speed > 0){
            this.speed -= this.friction
        }
        if(this.speed < 0){
            this.speed += this.friction
        }

        if(Math.abs(this.speed) < this.friction){
            this.speed = 0
        }

       if(this.speed > 0 || this.speed < 0){
            const flip = 1

         if(this.control.left){
            this.angle += 0.01 * flip
            }
        if(this.control.right){
            this.angle -= 0.01 * flip
            }
       }

        this.y += Math.cos(this.angle) * this.speed;
        this.x += Math.sin(this.angle) * this.speed;
    }
    #polygonCreator(){
        let poly = []
        let radius = Math.hypot(this.height, this.width)/2;
        let apha = Math.atan2(this.height, this.width);
        
        poly.push(
            {
                x :this.x - Math.sin(this.angle + apha)*radius,
                y : this.y  -  Math.cos(this.angle + apha)*radius
            },
            {
                x :this.x - Math.sin(this.angle - apha)*radius,
                y : this.y  - Math.cos(this.angle - apha)*radius
            },
            {
                x :this.x - Math.sin((Math.PI + this.angle) + apha)*radius,
                y : this.y  -  Math.cos((Math.PI + this.angle) + apha)*radius
            },
            {
                x :this.x - Math.sin((Math.PI + this.angle) - apha)*radius,
                y : this.y  -  Math.cos((Math.PI + this.angle) - apha)*radius
            }
        )
        return poly;
    }
}