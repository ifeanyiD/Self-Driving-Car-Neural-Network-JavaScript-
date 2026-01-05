const canvas = document.getElementById("canvas");

canvas.width = 250;
canvas.style.backgroundColor = "rgba(61, 55, 55, 1)";

const ctx = canvas.getContext("2d");


const road = new Road(canvas.width, canvas.width*0.95, 3);

const traffic = [
    // new Car(road.laneCenter(2), 70, 50, 35, "Computer",2.7),
    // new Car(road.laneCenter(0), -70, 50, 35, "Computer"),
    // new Car(road.laneCenter(2), -200, 60, 30, "Computer"),

    // new Car(road.laneCenter(1), -400, 50, 35, "Computer",2.9),

    new Car(road.laneCenter(0), -600, 60, 30, "Computer"),

    // new Car(road.laneCenter(1), -800, 50, 35, "Computer"),

    // new Car(road.laneCenter(2), -1000, 60, 30, "Computer"),

    // new Car(road.laneCenter(0), -1200, 50, 35, "Computer"),
    // new Car(road.laneCenter(1), -1300, 60, 30, "Computer"),

    // new Car(road.laneCenter(2), -1490, 60, 30, "Computer"),

    // new Car(road.laneCenter(1), -14000, 60, 30, "Computer"),

    // new Car(road.laneCenter(2), -1600, 60, 30, "Computer",2.8),

    // new Car(road.laneCenter(1), -1800, 60, 40, "Computer"),

    // new Car(road.laneCenter(1), -2000, 60, 30, "Computer"),
    // new Car(road.laneCenter(2), -2200, 60, 30, "Computer",2.9),
    new Car(road.laneCenter(1), -2400, 60, 30, "Computer"),
    // new Car(road.laneCenter(2), -2600, 60, 30, "Computer", 2.8),
    new Car(road.laneCenter(2), -2600, 60, 30, "Computer", 2.8),
    // new Car(road.laneCenter(1), -2600, 60, 30, "Computer", 2.75),
    new Car(road.laneCenter(0), -2600, 60, 30, "Computer", 2.71),
    // new Car(road.laneCenter(1), -2600, 60, 30, "Computer", 2.72),
    new Car(road.laneCenter(2), -2600, 60, 30, "Computer", 2.73),
    new Car(road.laneCenter(1), -2600, 60, 30, "Computer", 2.74),
    // new Car(road.laneCenter(0), -2600, 60, 30, "Computer", 2.69),
    // new Car(road.laneCenter(2), -2600, 60, 30, "Computer", 2.68),
    new Car(road.laneCenter(2), -110, 60, 30, "Computer", 5),
    // new Car(road.laneCenter(0), -710, 60, 30, "Computer", 3.9),
    new Car(road.laneCenter(1), -810, 60, 30, "Computer", 3.9),
    // new Car(road.laneCenter(0), -910, 60, 30, "Computer", 3.9),
    new Car(road.laneCenter(1), -1010, 60, 30, "Computer", 3.9),
    // new Car(road.laneCenter(2), -1110, 60, 30, "Computer", 3.9),
    new Car(road.laneCenter(1), -1210, 60, 30, "Computer", 3.9),
    new Car(road.laneCenter(0), -1390, 60, 30, "Computer", 3.9),
    // new Car(road.laneCenter(2), -1410, 60, 30, "Computer", 3.9),
    new Car(road.laneCenter(0), -2110, 60, 30, "Computer", 3.9),
    new Car(road.laneCenter(2), -2210, 60, 30, "Computer", 3.9),
    new Car(road.laneCenter(1), -2310, 60, 30, "Computer", 3.9),
    new Car(road.laneCenter(2), -2410, 60, 30, "Computer", 3.9),
    new Car(road.laneCenter(0), -2810, 60, 30, "Computer", 5),
    new Car(road.laneCenter(1), -2910, 60, 30, "Computer", 3.9),
    new Car(road.laneCenter(0), -2910, 60, 30, "Computer", 3.9),
    new Car(road.laneCenter(1), -3210, 60, 30, "Computer", 3.9),
    new Car(road.laneCenter(2), -3290, 60, 30, "Computer", 3.9),
    new Car(road.laneCenter(2), -3284, 60, 30, "Computer", 4),
    new Car(road.laneCenter(2), -3285, 60, 30, "Computer", 4),
    new Car(road.laneCenter(1), -3910, 60, 30, "Computer", 3.9),
    new Car(road.laneCenter(2), -4090, 60, 30, "Computer", 5.1),
    new Car(road.laneCenter(2), -4910, 60, 30, "Computer", 4),
    new Car(road.laneCenter(2), -4090, 60, 30, "Computer", 4),
    new Car(road.laneCenter(1), -4910, 60, 30, "Computer", 4.1),
    new Car(road.laneCenter(1), -4090, 60, 30, "Computer", 4.1),
    new Car(road.laneCenter(2), -4910, 60, 30, "Computer", 4.1),
    new Car(road.laneCenter(2), -4090, 60, 30, "Computer", 4.1),
    new Car(road.laneCenter(1), -4910, 60, 30, "Computer", 4.1),
    new Car(road.laneCenter(1), -4090, 60, 30, "Computer", 4.1),
]
let car = [];
let bestCar = car[0]
const n = 200;
for(let i = 0; i < n; i++){
     car.push(new Car(road.laneCenter(0), 200, 60, 30, "AI", 5.7));

}
function save(){
    localStorage.setItem("bestBrain", JSON.stringify(bestCar.brain))
}
function discard(){
    if(localStorage.getItem("bestBrain")){
        localStorage.removeItem("bestBrain")
    }
}
animate()

if(localStorage.getItem("bestBrain")){
    for (let i = 0; i < car.length; i++) {
        car[i].brain = JSON.parse(localStorage.getItem("bestBrain"));
        if(car[i] !== 0){
            NeuralNetwork.mutate(car[i].brain.level, 0.2);
        }
    }
    bestCar.brain = JSON.parse(localStorage.getItem("bestBrain"));
}



function animate(){

    for (const idx in car) {
        car[idx].update(road.border, traffic);
    }
    for (const idx in traffic) {
        traffic[idx].update(road.border, [])
    }

    canvas.height = window.innerHeight;
    ctx.save();
    bestCar = car.find(b => b.y === Math.min(...car.map(e =>e.y)))
    ctx.translate(0, -bestCar.y+canvas.height*0.7 );

    road.draw(ctx);
    for (const idx in traffic) {
        traffic[idx].draw(ctx, "green")
    }
    ctx.globalAlpha = 0.1

    for (const idx in car) {car[idx].draw(ctx);}
    ctx.globalAlpha = 1
    bestCar.draw(ctx, "blue", true);

    ctx.restore();
    requestAnimationFrame(animate);
}
