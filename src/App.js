import logo from './logo.svg';
import './App.css';
import FunctionalComponent from './Components/FunctionalComponent';
import ArrowFunction from './Components/ArrowFunction';
import ClassComponent from './Components/ClassComponent';
import PropsFunction from './Properties/PropsFunction';
import PropsArrow from './Properties/PropsArrow';
import PropsClass from './Properties/PropsClass';
import StateClass from './State/StateClass';
import StateFunctional from './State/StateFunctional';
import CounterAppFC from './State/StateFunctional';
import Toggle from './Toggle/Toggle';
import UnorderList from './Array/UnorderList';
import OrderList from './Array/OrderList';
import SelectionList from './Array/SelectionList';
import UnoderObject from './Object/UnoderObject';
import OrderObject from './Object/OrderObject';
import DeletingArray from './Task/DeletingArray';
import Table from './Task/Table';
import InlineCSS from './CSS/InlineCSS';
import ObjectCSS from './CSS/ObjectCSS';
import ExternalCSS from './CSS/ExternalCSS';
import MilesToKM from './Project/MilesToKM';
import EMI from './Bootstrap/EMI';
import Password from './Bootstrap/Password';
import Calculator from './Bootstrap/Calculator';
import { ButtonGroup } from 'react-bootstrap';

import CelsiusToFahrenheit from './Bootstrap/CelciusToFarenhiet';


import FormValidateYUP from './Yup/FormValidateYUP';
import ControlledComponent from './control uncontrol/ControlledComponent';
import UnControlledComponent from './control uncontrol/UnControlledComponent';
import CustomHook from './Hook/CustomHook';
import RegisterForm from './Formik/FormValidationFormIK';

import CourseDefault from './Properties/DefaultProps';
import CartAI from './Project/CartProjects/CartAI';
import NavBar from './Project/CartProjects/NavBar';
import EmployeeManagementSystem from './Project/EMS project/EmployeeManagementSystem';
import RunOnEvery from './useEffect/RunOnEvery';
import RunOnlyOnce from './useEffect/RunOnlyOnce';
import StateProp from './useEffect/StateProp';
import Deleting from './Array/Deleting';
import Adding from './Array/Adding';
import APIExample from './API/APIExample';
import { BrowserRouter, Routes, Route } from 'react-router';
import Nav from './Router/Nav';
import Home from './Router/Home';
import Products from './Router/Products';
import Form from './Router/Form';
import BookStore from './Test/Bookstore';
import SearchFilter from './ProjectsConcepts/SearchFilter';





function App() {
  return (
    <div className="App">
      {/* <header className="App-header">
        <img src={logo} className="App-logo" alt="logo" /> */}

      {/* <FunctionalComponent/> */}
      {/* <ArrowFunction/> */}
      {/* <ClassComponent/> */}
      {/* <PropsFunction name="hello hi" /> */}
      {/* <CourseDefault name="helo"/>
     <CourseDefault name="aruj"/>
     <CourseDefault name="helo"/> */}

      {/* <PropsArrow name="WELCOMES YOU"/> */}
      {/* <PropsClass name="say hi"/> */}
      {/* <StateFunctional/>
      <CounterAppFC/> */}
      {/* <Toggle/> */}
      {/* <UnorderList/>
      <OrderList/>
      <SelectionList/> */}
      {/* <UnoderObject/>
      <OrderObject/> */}
      {/* <DeletingArray/> */}
      {/* <InlineCSS/>
      <Table/>
      <ObjectCSS/>
      
      <MilesToKM/> */}
      {/* <SimpleInterest/> */}
      {/* </header> */}
      {/* <ExternalCSS/> */}
      {/* <Timer/> */}
      {/* <EMI/>  */}
      {/* <Password/>  */}
      {/* <Calculator/> */}
      {/* <ButtonGroup/> */}
      {/*        
       <CelsiusToFahrenheit/> */}
      {/* <FormValidateYUP/> */}
      {/* <ControlledComponent/> */}
      {/* <UnControlledComponent/> */}
      {/* <CustomHook/> */}
      {/* <RegisterForm/> */}

      {/* <NavBar/> */}
      {/* <CartAI/> */}
      {/* <NavBar/> */}
      {/* <EmployeeManagementSystem/> */}
      {/* <RunOnEvery/> */}
      {/* <RunOnlyOnce/> */}
      {/* <StateProp/> */}
      {/* <Deleting/> */}
      {/* <Adding/> */}
      {/* <APIExample/> */}

      {/* <Login/> */}


      {/* <BrowserRouter>
        <Routes>
          <Route
           path="/" element={<Nav/>}>
          <Route index element={<Home/>}/>
          <Route path="/products" element={<Products/>}/>
          <Route path="/form" element={<Form/>}/>
          </Route>



        </Routes>
      </BrowserRouter> */}

        <BookStore/>


        {/* <SearchFilter/> */}

    </div>
  );
}

export default App;
