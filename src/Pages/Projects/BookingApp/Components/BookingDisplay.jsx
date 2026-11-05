import { useContext} from "react"
import { DatabaseContext } from "../Services/BookingContext";
import styles from "../AppointmentSys.module.css"

export default function BookingDisplay(){
    const {booking} = useContext(DatabaseContext);
    return(
        <div className={styles.display}>
            <h1>Booking Details:</h1>
            {booking !== undefined && booking.length > 0 ? ( //booking is defined and has elements
                <ul>
                    {booking.map((b) => (
                        <li key={b.id}> 
                            {b.fname} {b.lname} {b.time} {b.date}  
                        </li>
                    ))}
                </ul>
            ): booking !== undefined ? ( //Reads as: Booking is not equal to undefined. Which means it Is defined but empty.
                <p>Bookings is empty</p>
            ):( 
                <p>Unable to Reach database</p>
            )}
        </div>
)};