class NeuralNetwork{
    constructor(networks){
        this.level = [];

        for (let i = 0; i < networks.length - 1; i++) {
            this.level.push( new Level(networks[i], networks[i + 1]));
        }
    }
    static feedforward(level, givenInput){
        let levels = level.level
        let output  = Level.feedforward(levels[0], givenInput);
        for(let i = 1; i < levels.length; i++){
            output = Level.feedforward(levels[i], output)
        }
        return output
    }
    static mutate(levels, amount=1){
        levels.forEach(level => {
            for (let i = 0; i < level.biases.length; i++) {
                level.biases[i]= lerp(level.biases[i], rand(), amount);
            }
            for (let i = 0; i < level.weight.length; i++) {
                for (let j = 0; j < level.weight[i].length; j++) {
                    level.weight[i][j]= lerp(level.weight[i][j], rand(), amount);
                }                
            }
        });
    }
}

class Level{
    constructor(x, y)//x : inputSize and y : outputSize
    {
        this.inputSize = new Array(x);
        this.ouputSize = new Array(y)
        this.biases = Array.from({length : y}, ()=> rand())

        this.weight = Array.from({length : y}, () => 
            Array.from({length : x}, ()=> rand() )
        );
    }
    
    static feedforward(levels, givenInput){
        let activation = levels.inputSize;
        for(let i = 0; i < givenInput.length; i++){
            activation[i] = givenInput[i]
        }
         
        for (let i = 0; i < levels.ouputSize.length; i++) {
            let sum = 0;

            for (let j = 0; j < levels.inputSize.length; j++) {
                sum += levels.weight[i][j] * activation[j];
            } 
            if(sum > levels.biases[i]) levels.ouputSize[i] = 1;
            else levels.ouputSize[i] = 0;

        }
        return levels.ouputSize;
        
    }
}




function rand(min = -1, max = 1){
    return Math.random() * (max - min) + min;
}










// class NeuralNetWork{
//     constructor(neuronCounts){
//         this.levels = []
//         for (let i = 0; i < neuronCounts.length - 1; i++) {
//             this.levels.push(new Level(
//                 neuronCounts[i], neuronCounts[i + 1]
//             ));
//         }
//     }
//     static feedForward(givenInput, network){
//         let outputs = Level.feedForward(
//             givenInput, network.levels[0]);
//         for (let i = 1; i < network.levels.length; i++) {
//             outputs = Level.feedForward(
//                 outputs, network.levels[i]);
//         }
//         return outputs
//     }
// }


// class Level{
//     constructor(InputLength, OuputLength){
//         this.inputs = new Array(InputLength);
//         this.output = new Array(OuputLength)
//         this.biases = new  Array(OuputLength);

//         this.weight = [];

//         for (let i = 0; i < this.inputs.length; i++) {
//             this.weight[i] = new Array(this.output)
//         }

//         Level.#randomize(this);
//     }
//     static #randomize(level){
//         for (let i = 0; i < level.inputs.length; i++) {
//             for (let j = 0; j < level.output.length; j++) {
//                 level.weight[i][j] = Math.random() * 2 - 1
//             }            
//         }
//         for (let i = 0; i < level.biases.length; i++) {
//             level.biases[i] = Math.random()*2 - 1
//         }
//     }
//     static feedForward(givenInput, level){
//         for (let i = 0; i < level.inputs.length; i++) {
//             level.inputs[i] = givenInput[i];
//         }
//         for (let i = 0; i < level.output.length; i++) {
//             let sum  = 0;
//             for (let j = 0; j < level.inputs.length; j++) {
//                 console.log(level.inputs)
//                 sum += level.inputs[j] * level.weight[j][i];
//             }
//             if(sum > level.biases[i]){
//                 level.output[i] = 1;
//             }
//             else{
//                 level.output[i] = 0
//             }
//         }
//         return level.output;
//     }
// }



