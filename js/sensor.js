class Sensor{
    constructor(car){
        this.car = car;
        this.length = 100;
        this.rays = 5;
        this.angle = Math.PI/4;
        this.rayArr = [];

        this.intersect = [];
    }


    update(border, traffic){
        this.rayArr = [];
        this.intersect = [];
        this.#updateRays();

        for (const ray in this.rayArr) {
            const touches = this.#getIntersection(
                this.rayArr[ray], 
                border,
                traffic
            );
             this.intersect.push(touches)
        }
    }
    #getIntersection(ray, border, traffic){
        let readings = [];
        for (const b in border) {
            const points = intersection(
                border[b][0],
                border[b][1], 
                ray[0], 
                ray[1]
            )
            if(points){
                readings.push(points)
            }
        }
        for (let i = 0; i < traffic.length; i++) {
            const poly = traffic[i].polygon;
            for (let j = 0; j < poly.length; j++) {
                const value = intersection(
                    ray[0],
                    ray[1],
                    poly[j],
                    poly[(j + 1)% poly.length]
                )
                if(value) readings.push(value);
            }
        }
        if(readings.length > 0){
            let offset = readings.map(e => e.offset);
            let min = Math.min(...offset);
            return readings.find(e=>e.offset === min)
        }
        else return null
    }
    draw(ctx){
        for (let i = 0; i < this.rays; i++) {
            let end = this.rayArr[i][1]
            if(this.intersect[i]){
                end = this.intersect[i]
            }
            ctx.beginPath();
            ctx.strokeStyle = "yellow";
            ctx.lineWidth = 2;
            ctx.moveTo(this.rayArr[i][0].x, this.rayArr[i][0].y);
            ctx.lineTo(end.x, end.y);
            ctx.stroke();

            ctx.beginPath();
            ctx.strokeStyle = "black";
            ctx.lineWidth = 2;
            ctx.moveTo(end.x, end.y);
            ctx.lineTo(this.rayArr[i][1].x, this.rayArr[i][1].y);
            ctx.stroke();

        }
    }
    #updateRays(){
        for (let ray = 0; ray < this.rays; ray++) {
            let angle = lerp(this.angle, -this.angle, ray/(this.rays-1)) + this.car.angle;
            let xcoord = this.car.x - Math.sin(angle) * this.length;                
            let ycoord = this.car.y - Math.cos(angle) * this.length; 

            let start = {x : this.car.x, y : this.car.y}
            let end = { x : xcoord, y : ycoord}
            this.rayArr.push([start, end])   
        }
    }
}