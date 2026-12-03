import axios from "axios";
import { Table, Entries, Food} from "./HealthApp";

const api = axios.create({
    baseURL: import.meta.env.DEV ? '/' : import.meta.env.VITE_BACKEND_URL
})

export const createFood = async() =>{
    try{

    }
    catch(error){
        console.log(error);
    }
}

export const fetchFood = async(): Promise<Food[]> => {
    try{
    const response = await api.get(`/api/foodList`);
    return Array.isArray(response.data) 
        ? response.data
        : [];
    }
    catch(error){
        console.log(error);
        throw error;
    }
};


export const createLog = async({date} : {date: Date}, {userID}: {userID: number}) =>{
    try{
        const response = await api.post(`/api/userLogs`, {params: {id: userID, date: date}})
    }
    catch(error){
        console.log(error)
    }
}
export const fetchLogs = async({userID} : {userID: number}): Promise<Table[]> => {
    try{
    const response = await api.get(`/api/userLogs`, {params: {id: userID}});
    return Array.isArray(response.data) ? response.data : [];
    }
    catch(error){
        console.log(error);
        throw error;
    }
};

export const createEntry = async({logID} : {logID: number}) => {
    try{
        const response = await api.post(`/api/`, {params: {id: logID}});
        console.log(`Added:`, response.data)
        alert("Entry Added");
    }
    catch(error){
        console.log(error);
        throw error;
    }
}

export const fetchEntries = async({logID} : {logID: number}): Promise<Entries[]> => {
    try{
        const response = await api.get(`/api/logEntries`, {params: {id: logID}});
        return Array.isArray(response.data) ? response.data : [];
    }
    catch(error){
        console.log(error);
        throw error;
    }
}
 


export const deleteEntry = async({selected}: {selected:Table}) =>{
    try{
        await api.delete('', {params : {id: selected.logID}});
    }
    catch(error){
       console.log(error) 
    }
}

export const updateEntry = async() =>{
    try{

    }
    catch(error){
        console.log(error)
    }
}

