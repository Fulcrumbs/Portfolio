import express from 'express'
import pkg from 'pg'
import cors from 'cors'
import dotenv from 'dotenv'
dotenv.config()
//BACKEND BACKEND BACKEND
const {Pool} = pkg

//Middleware?
const app = express();
const port = process.env.PORT;

const allowedOrigins = [
    process.env.FRONTEND_URL,
    process.env.BACKEND_URL,
    'http://localhost:5173',
]

const corsOptions = {
    origin: allowedOrigins, // Your React app's address
    methods: ['GET', 'POST', 'PUT', 'DELETE'],
    allowedHeaders: ['Content-Type'],
};

app.use(cors(corsOptions));
app.use(express.json());

//postgres connection
const bookings = new Pool(
process.env.NODE_ENV === 'development' ? {
    host: process.env.DB_HOST,//'localhost',
    database: process.env.DB_DATABASE,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    port: 5432, //default port apparently, I wonder if I can change it?
    idleTimeoutMillis: 1000,
    connectionTimeoutMillis: 1000
    } 
    :
    { 
    connectionString: process.env.CONNECTION_STRING, 
    ssl: {rejectUnauthorized: false}
    }
);

// const media = new Pool({
//     host: process.env.DB_HOST,
//     port: 5432, //default port apparently, I wonder if I can change it?
//     database: process.env.DB_DATABASE_1,
//     user: process.env.DB_USER,
//     password: process.env.DB_PASSWORD,
//     idleTimeoutMillis: 1000,
//     connectionTimeoutMillis: 1000
// });

const health = new Pool({
    host: process.env.DB_HOST,
    port: 5432, //default port apparently, I wonder if I can change it?
    database: process.env.DB_DATABASE_2,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    idleTimeoutMillis: 1000,
    connectionTimeoutMillis: 1000
});
// SELECT * from Dietary_Values{
// ID:ROW.ID ROW.Food, ROW.Kilojoule(kj) ,row.Protein(g), row.Carbohydrate(g), row.Fat(g) row.Volume(g/mls)}
/**This my API for the Booking & AppointmentSys project
 * Should fetch the appointments table and grab all rows. 
 * How does it know what the columns are?
 * So in my projects, I'll have to ask for 'api/appoinment'?
 */


app.get(`/api/appointment`, async(req,res)=>{ //this is the part where I believe I 'create' the api
    try{
        const result = await bookings.query(
            "SELECT *, TO_CHAR(appointment_time, 'HH12:MI:SS') AS appointment_time, TO_CHAR(appointment_date, 'DD-MM-YYYY') AS appointment_date  FROM appointments"); 
        const rows = Array.isArray(result.rows) ? result.rows : [];
        res.json(rows.map(row => ({
            id: row.id,
            fname: row.first_name,
            lname: row.last_name,
            time: row.appointment_time,
            date: row.appointment_date
        })
        ));
    } catch(error){
        console.error('Error fetching data:', error.message);
        console.error('Full DELETE error: ', error)
        res.status(500).send('Server Error')
    }
});

app.delete(`/api/appointment`, async(req,res) => {
    try{
        console.log("Deleting data:", req.query);
        const {id} = req.query;
        const remove = await bookings.query(
            "DELETE FROM appointments WHERE id = $1", [id]
        );
        res.status(201).send({Message:"Deleted booking for:", remove});
    }catch(error){
        console.error('Error during delete: ', error.message);
        console.error('Full DELETE error: ', error)
        res.status(500).send('Server Error');
    }
});

app.put(`/api/appointment`, async(req,res) =>{
    try{
        console.log("Updating data:", req.body);
        const {id, first_name, last_name, appointment_time, appointment_date} = req.body;
        const update = await bookings.query(
            "UPDATE appointments SET first_name=$2, last_name=$3, appointment_time=$4, appointment_date=$5 WHERE id = $1", 
            [id, first_name, last_name, appointment_time, appointment_date]
        );
        res.status(200).send({Message:"Updated booking for:", update});
    } catch(error){
        console.error('Error during update: ', error.message);
        console.error('Full PUT error: ', error)
        res.status(500).send('Server Error');
    }
});

app.post(`/api/appointment`, async(req, res)=>{
    try{
        console.log("Data recieved:", req.body);
        const {first_name, last_name, appointment_time, appointment_date} = req.body;
        const result = await bookings.query(
           "INSERT INTO appointments (first_name, last_name, appointment_time, appointment_date) VALUES($1,$2,$3,$4)", 
           [first_name, last_name, appointment_time, appointment_date]
        );
        res.status(201).send({Message:"Submitted a booking for:", result});
    } catch(error){
        console.error('Error during creating: ', error.message);
        console.error('Full POST error : ', error)
        res.status(500).send('Server Error');
    }
});

// app.get('/', (req, res) => {
//     res.send('Server is running!');
// });

app.listen(port,() => {
    console.log(`Server running on port:${port}`);
});


app.get(`/api/foodList`, async(req, res)=> {
    try{
        const result = await health.query(
            'SELECT * FROM dietary_values'
        )
        const rows = Array.isArray(result.rows) ? result.rows : [];
        res.json(rows.map(row => ({
            id: row.id,
            name: row.food_label,
            calories: Math.round(row.kilojoule_kj / 4.184),
            protein: row.protein_g,
            carb: row.carbohydrate_g,
            fat: row.fat_g,
            volume: row.serving_size
        })
    ))
    }
    catch(error){
        console.error(error)
        res.status(500).send('server error')
    }
})

app.get(`/api/userLogs`, async(req, res) => {
    try{
        const {id} = req.query
        const result = await health.query(
            'SELECT * FROM logs WHERE user_id = $1' , [id]
        )
        console.log("We got data? here maybe I dunno")
        const rows = Array.isArray(result.rows) ? result.rows : [];
        res.json(rows.map(row => ({
            logID: row.log_id,
            creationDate: row.log_date
        })
    ))
   }
   catch(error){
    console.error(error);
    res.status(500).send('Server Error')
   }
})


app.get(`/api/logEntries`, async(req, res) => {
    try{
        const {id} = req.body;
        const result = await health.query(
            'SELECT * FROM entries JOIN entries ON entries.consumable_id = dietary_values.consumable_id WHERE log_id = $1'  , [id]
        )
    }
    catch(error){
        console.error(error);
        res
    }
})
//Next time I commit staged changes, I gotta do this: 
//git rm -r --cached .git add . >git commit -m"removed all files from gitignore" > git push origin master


//BS ChatGPT fixes that didn't even need to happen, thanks for nothing, stupid robot.
// Fix appointment_time to always include seconds
// const fixedTime = appointment_time.length === 5
// ? appointment_time + ":00"
// : appointment_time;

// Fix appointment_date to include time if missing
// const fixedDate = appointment_date.length === 10
// ? appointment_date + " 00:00:00"
// : appointment_date;

// Fix appointment_time to always include seconds
// const fixedTime = appointment_time.length === 5
// ? appointment_time + ":00"
// : appointment_time;

// Fix appointment_date to include time if missing
// const fixedDate = appointment_date.length === 10
// ? appointment_date + " 00:00:00"
// : appointment_date;