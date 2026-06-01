import sweet, { SweetAlertOptions, SweetAlertIcon  } from "sweetalert2"

function alert(icon: SweetAlertIcon, title:string, msg:string ){
    sweet.fire({
        icon: icon,
        title,
        text:msg
    })
}

export {
    alert
}