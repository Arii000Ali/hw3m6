import {create} from 'zustand';
import {immer} from 'zustand/middleware/immer';
import {devtools} from 'zustand/middleware';
import {persist} from 'zustand/middleware';

const countStore = create(persist(devtools(immer((set)=>{
    return {
        count: 0,
        incrementCount: () =>{
            set(state =>{
                if(state.count < 15)
                state.count++
            })
        },
        decrementCount: () =>{
            set(state =>{
                if(state.count > 0)
                state.count--
            })
        },
        reset: () =>{
            set(state =>{
                state.count = 0
            })
        },
             PlusFife: () =>{
            set(state =>{
                
                state.count = Math.min(15, state.count +5)
            })
        },
        minusFive: () => {
            set(state =>{
                    state.count = Math.max(0, state.count -5)
            })
        }
        

    }
}))));
export default countStore