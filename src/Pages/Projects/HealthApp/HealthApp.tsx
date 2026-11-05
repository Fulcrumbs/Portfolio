import {QueryClient , QueryClientProvider, useMutation, useQuery, UseQueryResult} from '@tanstack/react-query'
import {fetchEntries, fetchFood, fetchLogs} from './API.js'
import styles from "./HealthApp.module.css"
import { ChangeEvent, Dispatch, SetStateAction, useEffect, useState } from 'react';
import React from 'react';

/**
 * So my querying has to go like this:
 * 
 * User? fetch * logs using their id.
 * default display table will be log_id where date === currentDate.
 * 
 * if creationDate != currentDate run query to grab all entries 
 * 
 */

//todo create a way to duplicate input field, cloneElement is not recommended. 'Not found' if not in database. function quantity*values
//todo make inputrow display at least min 1 row and able to display the loaded table rows.


const queryClient = new QueryClient();

//interface is like a blueprint for how an object should look, what keys it will have and what types those keys will be.
export interface Food{
    consumableID: number;
    name: string;
    calories: number;
    protein: number;
    fat: number;
    carb: number;
    volume: number;
}
interface FoodQueryProp{
  query: UseQueryResult<Food[]>
}

// export interface FullLog{
//   AllEntries: Array<DailyTable[]>
// }
//Could be useful if I decide to use localStorage?
//each row will be made of two numbers [[1, 3.4], [3 , 4.5]] being like id and serving size. 
  //With that info the calorietotal column can be obtained by querying the id and retunring the calories column 
  //Similar here, becomes redundant because we can add up all the calorietotal columns similar to the above.
  //query table, return all rows 
export interface DailyTable{
  logID: number; 
  creationDate: string; 
}
interface DailyTableQueryProp{
  query: UseQueryResult<DailyTable[]>
}

export interface Entries{
  entryID: number;
  servingSize: number;
}
interface EntriesQueryProp{
  query: UseQueryResult<Entries[]>
}

interface Totals{
  dailyProteinIntake: number;
  dailyFatIntake: number;
  dailyCarbIntake: number;
  dailyCalorieIntake: number;
}
function LoadTable(){
  //
}

function SaveTable(){
  //save each rows food.id, table id = todaysdate

}

function AddRow({foodName} : {foodName : string}, {setFoodName} : {setFoodName : React.Dispatch<React.SetStateAction<string>>}){
    // setFoodName(foodName)
  //   const addToDailyEntry = {
  //const updatedRows = {
  // }

  // }
}

function RemoveRow(){
  //selectedRow
  //-calorie, -protein -fat and -carb totals of the selected row.
  // updatedRows = currentrows filter all row ids != to selected.id
  // ...table,
  // rows: [...updatedRows]  
}

function LogDisplay() {
  const date = new Date()
  const currentDate = date.toLocaleDateString()
  const [selectedTable, setSelectedTable] = useState({
    logID: 1, //Can't really hardcode this
    creationDate: currentDate
  })
  const mockUser = {
    userID: 0,
    name: 'Jason'};

  const foodQuery = useQuery({
    queryKey: ['foodData'],
    queryFn: fetchFood
  })  
  const logQuery = useQuery({
    queryKey: ['tableLogs', mockUser.userID],
    queryFn: () => fetchLogs({userID: mockUser.userID})
  })
  // const displayTable = { // logQuery.data?.find(table => table.id === currentTable)
  //     id: logQuery.logID || 0,
  //     dateCreated: logQuery.creationDate || currentDate
  //   }


  const entries = useQuery({
    queryKey:['entries', selectedTable.logID],
    queryFn: () => fetchEntries({logID: selectedTable.logID})
 })

  const saveTableandEntries = useMutation({
    // mutationFn: () => save()
  })

  // const logEntries = {
  //   itemID : entries.entryID,
  //   servingSize: entries.servingSize
  // }


  

  //make this a based on the query
  let placeholderTotals = {
    dailyProteinIntake: 0,
    dailyCarbIntake: 0,
    dailyFatIntake: 0,
    dailyCalorieIntake: 0
  }
  
  
  return(
    <div className={styles.page}>
      <span>
        <label>Select Table - </label> 
        {logQuery.data?.map((log) =>(
          <select id={String(log.logID)} 
            onChange={(e) => setSelectedTable(prev => ({...prev, logID: Number(e.target.value)}))}>
              <option>{log.creationDate.split("T")[0]}</option>
          </select>
        ))}
    </span>
    {/* <span>
      <label>Select Table - </label> 
      <select>
        <option>{currentDate}</option>
      </select>
    </span> */}
      <table id={String(selectedTable.logID)}>
        <ColumnTitles date={selectedTable.creationDate}/>
        <tbody>
          {entries.data?.map(() => 
            <InputRow props={{query: foodQuery}}/>) || <InputRow props={{query: foodQuery}}/>} 
        </tbody>
        <ColumnTotals totals={placeholderTotals}/>
      </table>

      <span>
        <button>Add item</button>
        <button>Save Table</button>
      </span>
      

    </div>
  )
}


function ColumnTitles({date}: {date:string}){
  const columnTitles = ['Consumable', 'Serving Size','Calories per serving size', 'Servings', 'Protein', 'Fat', 'Carb', 'Calorie Total']
  return(
  <thead>
    <p>{date}</p>
    <tr>
      {columnTitles.map(title =>
        <th>{title}</th>
      )}
    </tr>
  </thead>
  )
}

function ColumnTotals({totals} : {totals : Totals}){
  //Seprate query for totals?
  return(
  <tfoot>
    <tr>
      <td></td>
      <td></td>
      <td></td>
      <td></td>
      <td>Protein Total: {totals.dailyProteinIntake}</td>
      <td>Fat Total: {totals.dailyFatIntake}</td>
      <td>Carb Total: {totals.dailyCarbIntake}</td>
      <td>Daily Calorie Total: {totals.dailyCalorieIntake}</td>
    </tr>
  </tfoot>
  )
}

function consumableInfo({item}: {item: Food} ){
  //This is going to replace my current layout to make the table more succinct, if users are curious about how much an individual item contains.
  return(
    <>
    <input popover=''>Info</input>
    <p> Each {item.name} contains: {item.calories} Calories, {item.protein}gs of Protein, etc etc</p>
  </>
  )
}

function CreateDailyTable(dailyLog: DailyTable){
  //query dailyLog
  //IF id (which will have a date timestamp) != to date.now.currentdateformat
  //Add rows to new dailytable
  /** 
 * columnTitles
 * rows
 * columnTotal
*/
  const [entry, setEntry] = useState({
    id: Date(),
    table: {
      rows: []
    }
  })
}

function InputRow({props} : {props : FoodQueryProp}){
  const [quantity, setQuantity] = useState(0)
  // const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => { 
  //   setEntry(prev => ({
  //     ...prev,
  //     [e.target.name] : e.target.value 
  //   }))
  // }
  const [foodName, setFoodName] = useState('')
  const foodItem = props.query.data?.find(food => food.name === foodName);
  const calorieTotal = Math.round((foodItem?.calories ?? 0) * quantity);
  return(
    <>
    <datalist id='foodDatabase'>
      {props.query.data?.map((food) => (
        <option key={food.consumableID}>
          {food.name}
        </option>
      ))}
    </datalist>
    
    <tr className={styles.tableRow}>
      <td><input name='foodName' type='text' list='foodDatabase' placeholder='Enter food/drink' onChange={(e) => setFoodName(e.target.value)}/></td>
      {foodItem === undefined ? <td>Not Found</td>: (
        <React.Fragment key={foodItem.consumableID}>
          <td>{foodItem.volume}</td>
          <td>{foodItem.calories}</td>
          <td><input name='quantity' type='number' onChange={(e) => (setQuantity(e.target.valueAsNumber))}/></td>
          
          <td>{foodItem.protein}</td>
          <td>{foodItem.fat}</td>
          <td>{foodItem.carb}</td>
          <td>{calorieTotal}</td>
          <button>Edit</button>
          <button>Delete</button>
        </React.Fragment>
      )}
    </tr>
    </>
  )
}

export default function DietLog() {
  return(
    <QueryClientProvider client={queryClient}>
      <LogDisplay/>
    </QueryClientProvider>
  )
}

/**
 * Replicate the diet log in my obsidian vault.
 * Probably just have it be automatic for certain foods: Get request will send food and retrieve the per 100g value and nutritional values.
 * convert entered amount into calories based on standard in database.
 * So if I enter 200g of banana, the search will look for banana, use bananas per 100g value 200/100g then in each of the columns * by the result.
 * Fudge some numbers so 100g of banana will be 70 calories 1g Protein, 20Carbs and 1g Fat.
 * I enter 200g of bananas. 200/100 = 2. 70*2 = 140. 1*2 = 2, 20*2=40 and 1*2=2.
 * I enter 50g Bananas. 50/100 = 0.5. 70*0.5=35 1*0.5=0.5, 20*0.5=10 and 1*0.5=0.5.
 * const multiplier = userAmount/databaseAmount
 * const finalValue = columnValue*multiplier
 * GET all values where name equals userInput
 *todo: 
 */
{/* <datalist id='AllLogs'>
      {logQuery.data?.map((log, index) => (
        <option key={index}>
          {log.id.toString()}
        </option>
      ))}
      </datalist> */}