function lerp(start, end, step){
    return start + (end - start) * step
}
function intersection(A,B,C,D){

    let tTop = (D.x - C.x) * (A.y - C.y) - (D.y - C.y) * (A.x -C.x); 
    let uTop = (C.y - A.y) * (A.x - B.x) - (C.x - A.x) * (A.y - B.y)
    let bottom = (D.y - C.y) * (B.x - A.x) - (D.x - C.x) * (B.y - A.y);
    
    if(bottom !== 0){
        const t = tTop/bottom;
        const u = uTop/bottom;

        if(u >= 0 && u <= 1 && t >=0 && t<=1){
            return {
                x : lerp(A.x, B.x, t),
                y : lerp(A.y, B.y, t),
                offset : t
            }
        }
    }
    return null
}

function carIntersection(poly1, poly2){
    let touches;
    for(let poly in poly1){
        for (let i = 0; i < poly2.length; i++) {

            touches = intersection(
                    
                    poly2[i],
                    poly2[(i + 1) % poly2.length],
                    poly1[poly],
                    poly1[(poly +  1) % poly1.length],
            ) 
            if(touches) return true
        }
    }
    return false
}