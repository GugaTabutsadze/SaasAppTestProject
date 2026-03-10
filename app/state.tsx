import { atom } from "recoil";

export interface UserType {
  name: string
  userName: string
  email: string
  uid: string
  fullName?: string
  role?: string
}

export const userState = atom<UserType>({
  key: "userState",
  default: {
    name: "",
    userName: "",
    email: "",
    uid: "",
    fullName: "",
    role: "",
  },
})