import React from "react";
import { Component } from "react";
import { v4 as uuidv4 } from "uuid";
import './ssxc.css'
import Addcom from "./PhoneBookCom/create";
import Show from "./PhoneBookCom/Show";


const ContactList=[{
    id:uuidv4(),
    name:"Vishnu",
    number:70102389283,
    isBlocked:false
},{
    id:uuidv4(),
    name:"Ganesh",
    number:7462892397,
    isBlocked:true
},{
    id:uuidv4(),
    name:"Anil",
    number:768375495,
    isBlocked:false
},{
    id:uuidv4(),
    name:"Sanjay",
    number:47759459,
    isBlocked:true
}]
class Shiva extends Component{
    state={
        ContactList:ContactList,
        addForm:false,
        ContactDetails:false

        
    }

    showDetails=()=>{
        this.setState(prev => ({
            addForm: !prev.addForm,
            

          
}));
    }
    showContactDetails = () => {
        this.setState((prev) => ({
            ContactDetails: !prev.ContactDetails
        }));
        };
    addintoContactDetails = ({ name, number }) => {
        const newContact = {
            id: uuidv4(),
            name,
            number,
            isBlocked: false
        };

        this.setState((prev) => ({
            ContactList: [...prev.ContactList, newContact]
        }));
        };
    render(){
        const {addForm,ContactDetails,ContactList}=this.state
        return(
            <div className="shiva">
                <div className="par">
                    <div>
                        <h1 className="Ss">PhoneBook</h1>
                    </div>
                    <div className="shivpar">
                        <button className="btns" onClick={this.showContactDetails}>Contact List</button>
                        
                        <button className="btns"> Blocked List</button>
                    </div>
                </div>

                <div className="the">
                    <h1 className="frd">A friend’s number is just a memory away — add it now!</h1>
                    <br>
                    </br>
                    <br>
                    </br>
                    <button className="btnss" onClick={this.showDetails}>Add New Contact</button>


                </div>
                { addForm && <Addcom  addintoContactDetails={this.addintoContactDetails}/>}
                

                {ContactDetails && <Show ShowingDetails={ContactList} />}

                
                
            </div>
        )
    }
}
export default Shiva
