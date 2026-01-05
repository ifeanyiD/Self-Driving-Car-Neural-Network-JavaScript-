class Road{
    constructor(width, x, lane = 3){
        this.x = x;
        this.width = width;
        this.left = this.width - this.x

        this.right = this.x;

        const infinity = 1000000;
        this.top = -infinity;
        this.bottom = infinity;

        const leftTop = {x : this.left, y : this.top};
        const leftBottom = {x : this.left, y : this.bottom};
        const rightTop = {x :this.right, y  : this.top};
        const rightBottom = {x :this.right, y : this.bottom};
        this.border = [
            [leftTop, leftBottom],
            [rightTop, rightBottom]
        ]
        
        this.lane = lane
    }
    laneCenter(idx){
        let laneWidth = this.width / this.lane;
        let y = this.left + laneWidth*Math.min(idx, this.lane - 1) + laneWidth/2
        return  y;
    }
    draw(ctx){
        ctx.strokeStyle = "white";
        ctx.lineWidth = 5;
        for(let lane = 1; lane < this.lane; lane++){
            const xline = lerp(this.left, this.right, lane/(this.lane));
            ctx.beginPath()
            ctx.setLineDash([10,10]);
            ctx.moveTo(xline, this.top);
            ctx.lineTo(xline, this.bottom)
            ctx.stroke()
        }
        for(let borderLane = 0; borderLane < this.border.length; borderLane++){
            const line = lerp(this.left, this.right, borderLane/(this.border.length - 1));
            ctx.beginPath()
            ctx.setLineDash([]);
            ctx.moveTo(line, this.border[borderLane][0].y);
            ctx.lineTo(line, this.border[borderLane][1].y)
            ctx.stroke()
        }
    }
}