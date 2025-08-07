import { zodResolver } from "@hookform/resolvers/zod"
import { useState } from "react"
import {contactSchemas} from '../schemas/contactSchemas'
import { useForm } from "react-hook-form"

function ContactForm() {
    const {
        register,
        handleSubmit,
        formState:{errors},
        reset
    }=useForm({
        resolver:zodResolver(contactSchemas)
    })

     
    const onSubmit=(data)=>{
        console.log(data)
        reset () //clear form
    }

    return (

        <form onSubmit={handleSubmit(onSubmit)} 
        style={{display:'flex', flexDirection:'column', width:'300px', gap:'10px', margin:'20px auto', border:'6px solid green', padding:'10px'}}>
            <input type="text" name="name" placeholder="name" {...register("name")}/>
            {errors.name && <span style={{color:"red"}}>{errors.name.message}</span>}
            <input type="email" name='email' placeholder="email" {...register("email")}/>
            {errors.email && <span style={{ color: "red" }}>{errors.email.message}</span>}
            <input type="textarea" name="message" placeholder="message" {...register("message")}/>
            {errors.message && <span style={{ color: "red" }}>{errors.message.message}</span>}
            <button type="submit">Submit</button>

        </form>

    )
}
export default ContactForm