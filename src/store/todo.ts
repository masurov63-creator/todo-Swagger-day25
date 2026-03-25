import axios from "axios"
import { create } from "zustand"

let api = "http://37.27.29.18:8001/api/to-dos"
let apidelet = "http://37.27.29.18:8001/api/to-dos?id="

export interface IUser {
    id: number
    name: string
}



export const useTodo = create((set, get) => ({
    users: [],
    getData: async () => {
        try {
            const { data } = await axios.get<IUser[]>(api)
            set({ users: data.data })
        } catch (error) {
            console.error(error)
        }
    },
    deletUser: async (id) => {
        try {
            await axios.delete(`${apidelet}${id}`)
            get().getData()
        } catch (error) {
            console.error(error);
        }
    },
    addUser: async (obj) => {
        try {
            await axios.post(api, obj)
            get().getData()
        } catch (error) {
            console.error(error);
        }
    },

    deletImage: async (id: number) => {
        try {
            await axios.delete(`${api}/images/${id}`)
            get().getData()
        } catch (error) {
            console.error(error);
        }
    },
    addImag: async (id, form) => {
        try {
            await axios.post(`${api}/${id}/images`, form)
            get().getData()
        } catch (error) {
            console.error(error);
        }
    },
    editUser: async (obj) => {
        try {
            await axios.put(api, obj)
            get().getData()
        } catch (error) {
            console.error(error);
        }
    },
    getInfo: async (id) => {
        try {
            let { data } = await axios.get(`${api}/${id}`)
            set({ infoUser: data.data })
        } catch (error) {
            console.error(error)
        }
    },
}))