import { useEffect, useRef } from "react";

export function useDebounce(Orignalfn){
    const currentClock= useRef();
    const fn = ()=>{
        clearTimeout(currentClock.current);
        currentClock.current= setTimeout(Orignalfn,200);
    }
    return fn 
}