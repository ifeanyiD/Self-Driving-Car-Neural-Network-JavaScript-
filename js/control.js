class Control{
    constructor(car){
        this.car = car

        this.carType = this.car.type
        
        this.forward = false;
        this.backward = false;
        this.left = false;
        this.right = false;
        switch (this.carType) {
            case "KEY":
                this.#addEventListener();
                break
            case "Computer": 
                this.forward = true;
                break;
            default :
                break;
        }
    }
    #addEventListener(){
        document.onkeydown = (e)=>{
            switch (e.key) {
                case "ArrowUp":
                    this.forward = true;
                    break;
                case "ArrowDown":
                    this.backward = true;
                    break;
                    case "ArrowLeft":
                    this.left = true;
                    break;
                    case "ArrowRight":
                    this.right = true;
                    break;
                default:
                    break;
            }
        }
        document.onkeyup = (e)=>{
            switch (e.key) {
                case "ArrowUp":
                    this.forward = false;
                    break;
                case "ArrowDown":
                    this.backward = false;
                    break;
                    case "ArrowLeft":
                    this.left = false;
                    break;
                    case "ArrowRight":
                    this.right = false;
                    break;
                default:
                    break;
            }
        }
    }

    
}