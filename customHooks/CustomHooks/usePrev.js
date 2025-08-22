import { useEffect, useRef } from "react"

export const usePrev = (value)=>{
    const ref = useRef();
    useEffect(()=>{                 //2) then it get called
        ref.current= value;
    },[value]);
    return ref.current             //1)called first
}