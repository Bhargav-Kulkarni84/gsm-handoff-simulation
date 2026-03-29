function normalize(val,min,max){
    if(max == min) return 0;
    return (val-min)/(max-min);
}

export {normalize}