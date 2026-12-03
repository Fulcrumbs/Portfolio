import CarouselScroll from "../../Styles/Carousel";
import styles from "./Home.module.css"
import InfoModal from "../../Styles/infoPopover";

const infoModalContent = (
    <>
        <p>This is my little extra info about some of the technical aspects I might want to mention for some of my pages.</p>
        <ul>
            <li>
                <p>The svg carousel is a neat little thing, I see it a lot in other people's portfolios and thought "Wow that looks advanced!".<br></br>
                Understood Animate and translating the x axis, but how do they make it loop seemlessly?<br></br> 
                The 'trick' being that there's a duplicate element, seems so obvious in hindsight but I thought it was some super complex animation thing going on.</p>
            </li>
        </ul>
    </>
)
function ResumePage () {
    return(
        <div className={styles.page}>
            <InfoModal content={infoModalContent}/>
            <div className={styles.landing}>
                <h1>Welcome, Thanks for visiting!</h1>
                <br/>
                <p>
                    I appreciate your visit to my portfolio site, I'm an open book, all the nitty-gritty, messy, practical.. uh practice is on display, 
                    getting the reps in and prettying it up over time.
                <br/><br/>
                    Technology is a very interesting topic, incredible what mankind has been able to accomplish and create with it, I enjoy learning
                    about hardware, software, programming, mechatronics, networking and yeah, basically everything is interesting.<br/><br/>
                    I enjoy dabbling in creating functional applications that align with my interests in reducing friction towards recording keeping 
                    and small useful tools to help others help themselves.
                <br/>
                    {/* CSS not a strong interest for me
                    BUT... Spending hours trying to work out how to move something to a specific area, how to
                    resize something consistently across screen sizes, what kind of colours I should use and why something is off by ONE pixel has 
                    made for an intense learning experience and I'm definitely getting better at it now that I'm trying to prepare the site for show.*/}
                </p>
            </div>
            <div className={styles.section}>
                <h2 className={styles.title}>About</h2>
                <p className={`${styles.about} ${styles.content}`}>
                    <img className={styles.profileImage}
                    src="https://images.unsplash.com/photo-1734004997284-475f71f8e161?fm=jpg&q=60&w=3000&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" 
                    alt="Pic"/>
                    My name is Jason and currently a Disability Support Worker of 10 years. It has been a life enriching and character growing career.<br/>
                    I have completed a Cert IV in IT{`(Programming)`} through online study with TAFE and continue to support individuals within my role 
                    while participating in self-directed learning and searching for an opportunity within the tech field. 
                        <br/><br/>
                    I remain passionate about helping others and would love to combine my experience in support with my interest in technology.
                    As a pragmatic learner, I have focused my learning in a multitude of IT areas and 
                    I'd love to get hands-on and experience real world workflows and software utilization.
                    It's a extremely interesting field that is unbelievably deep and would love to be apart of it professionally.
                </p>
            </div>
            <div className={styles.section} >
                <h2 className={styles.title}>Skills & Projects</h2>
                <p className={`${styles.skills} ${styles.content}`}>
                    My website projects are just things I thought were interesting, cool or potentially useful and allow me to practice my React, C#, database, 
                    Python, HTML, CSS and JavaScript skills.<br/>
        
                    Here are some of the languages, libraries, tools and frameworks I've gained experience and understanding in so far:<br/>
                    {`(Yes, I sought out as many svg icons as I could so I too could do the cool scrolling thing. All the cool kids seem to be doing it.`}
                </p>
                <CarouselScroll/>
                <br/>
                <p>These are some of the completed projects utilizing some of those mysterious symbols.</p>
                <div className={styles.projectCards}>
            
                    <div className={styles.card}>
                        <a className={styles.imageOverlayWrapper} href="/TodoApp/TodoApp.jsx">
                            <h3>Kanban Style Task Manager</h3>
                            <img className={styles.projectPreview} src={'/Assets/Images/Screenshot 2026-09-26 190236.jpg'}/>
                        </a>
                        <p>
                            My spin on a Kanban Task Manager, stylized in tribute to my favourite videogame from my adolescence.<br/>
                            Started of as my attempt at a to-do list, a commonly recommended beginner project. <br/>
                            However, the idea of being able to organize and prioritize tasks by moving elements around the screen made its way into my head.<br/>
                            It ended up being a kind of Kanban board before I had even heard of them.<br/> 
                            I'm pretty happy with its implementation for now.<br/> 
                        </p>
                    </div>
                            {/* <ul>
                            <li>Stylised in tribute to one of my favourite games of all time.</li>
                            <li>Utilises the users localstorage to store and recall tasks.</li>
                            <li>Uses dnd-kit to allow users to prioritize and arrange them into columns.</li>
                            <li>Allows the ability to rearrange tasks in their columns through defined droppable areas and sortable components.</li>
                            <li>Basic CRUD operations on tasks.</li>*/}
                       
                    
                    <div className={styles.card}>
                        <a className={styles.imageOverlayWrapper} href="/HealthApp/HealthApp.tsx">
                            <h3>Calorie and Macronutrient Tracker</h3>
                            <img className={styles.projectPreview} src={'/Assets/Images/DietTracker.png'}/>
                        </a>

                        <p>
                            My current work in progress.<br/> Using this as the next step in implementing more complex database functionality as well as 
                            learning TypeScript.<br/>
                            I've found other trackers tedious to use and I want to create one that makes the process as silky smooth as possible to 
                            reduce the friction against consistency.
                        </p>
                    </div>
                    


                    {/* <div className={styles.card}>
                        <a href="TodoApp/TodoApp.jsx">
                            <img src={'/Assets/Images/Screenshot 2026-09-26 190236.jpg'}/>
                        </a>
                        <h3>Kanban Style Task Manager</h3>
                    </div>
                    <div className={styles.card}>
                        <h3>Kanban Style Task Manager</h3>
                        <a href="TodoApp/TodoApp.jsx">
                            <img src={'/Assets/Images/Screenshot 2026-09-26 190236.jpg'}/>
                        </a>
                        
                    </div> */}
                </div>
                
                {/* <ul>
                    <b>Languages:</b>
                    <ol>
                        <li>As I've been enjoying Web Development, I've become very familar with HTML, CSS and JavaScript and expanding into TypeScript.</li>
                        <li>C# was the first and main language utilized during my studies.</li>
                        <li>Python was the second language I began learning as part of my studies.</li>
                    </ol>
                    <b>Libraries:</b>
                    <ol>
                        <li>React has been my JavaScript library of choice.</li>
                        <li>dnd-kit </li>
                    </ol>
                    <b>Backend</b>
                    <ol>
                        <li>Node.js and Express for server capabilities.</li>
                        <li>PostgreSQL is my Database of choice as Render is my web host of choice and offers native management for Postgres</li>
                    </ol>   
                </ul> */}
            </div>
            {/* <div className="project">
                <h2>Projects</h2>
                The things I like working on are kind of in the realm of record keeping but I like to try and present it in interesting ways.
                I love when things finally click and work, I love the sense of progression when something that was originally undecipherable alien language
                suddenly starts to make sense. I also find it fun to go back to my code and sort it out, format it in more organised ways.
                i have utilised Playwright for end to end testing in my calculator applications as it can be pr 
            </div> */}
        
        </div>
    )
}

export default ResumePage;
