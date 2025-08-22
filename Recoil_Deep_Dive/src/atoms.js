import axios from "axios";
import { atom, selector } from "recoil";
//using atom for hardcore values
/*  
export const networkAtom= atom({
    key:"networkAtom",
    default:104
});
export const jobsAtom= atom({
    key:"jobsAtom",
    default:0
});
export const notificationsAtom= atom({
    key:"notificationsAtom",
    default:12
});
export const messagingAtom= atom({
    key:"messagingAtom",
    default:0
});    */
//using single atom for real fetching data from backend
export const notifications= atom({
    key:"network",//shoudn't default it to zero we should have fetch values as default values
    default:selector({
        key:"networkSelector",
        get: async ()=>{
            const res = await axios.get("https://sum-server.100xdevs.com/notifications")
            return res.data
        }
    })
});
export const totalNotificationSelector = selector({
    key:"totalNotificationSelector",
    get:({get})=>{
        const allNotification =get(notifications);
        return (
            allNotification.jobs + 
            allNotification.messaging +
            allNotification.notifications + 
            allNotification.network
        )
    }
})