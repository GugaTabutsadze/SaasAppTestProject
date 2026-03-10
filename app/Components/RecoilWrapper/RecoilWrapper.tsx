'use client'
import { ReactNode } from "react"
import { RecoilRoot } from "recoil"

export default (Props: {children: ReactNode}) => {
    return (
       <RecoilRoot>
         {Props.children}
       </RecoilRoot>
    )
}